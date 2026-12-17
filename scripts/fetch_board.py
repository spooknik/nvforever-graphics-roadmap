#!/usr/bin/env python3
"""Fetch LootJunkieAzza/projects/2 + untriaged graphics issues/PRs via GitHub GraphQL
and generate:
  - site/data/board.json        (full structured graph, PR changed files, overlaps, needsTriage)
  - site/data/board.js          (file:// fallback wrapper)
  - site/data/agent-summary.md  (compact machine-readable Markdown digest for AI agents)

Works in two auth modes with zero third-party dependencies:
  1. Env token (GitHub Actions / CI): PROJECT_READ_TOKEN or GITHUB_TOKEN via urllib.
  2. Local fallback: invokes `gh api graphql` using the active gh CLI keyring.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

OWNER = os.environ.get("NVF_PROJECT_OWNER", "LootJunkieAzza")
PROJECT_NUMBER = int(os.environ.get("NVF_PROJECT_NUMBER", "2"))
REPO_OWNER = os.environ.get("NVF_REPO_OWNER", "LootJunkieAzza")
REPO_NAME = os.environ.get("NVF_REPO_NAME", "NVForever")

PROJECT_QUERY = """
query($login: String!, $number: Int!, $cursor: String) {
  user(login: $login) {
    projectV2(number: $number) {
      title
      url
      shortDescription
      updatedAt
      items(first: 100, after: $cursor) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          id
          isArchived
          fieldValues(first: 20) {
            nodes {
              ... on ProjectV2ItemFieldSingleSelectValue {
                name
                field { ... on ProjectV2FieldCommon { name } }
              }
              ... on ProjectV2ItemFieldTextValue {
                text
                field { ... on ProjectV2FieldCommon { name } }
              }
              ... on ProjectV2ItemFieldPullRequestValue {
                pullRequests(first: 10) {
                  nodes {
                    number
                    title
                    url
                    state
                    isDraft
                    reviewDecision
                  }
                }
                field { ... on ProjectV2FieldCommon { name } }
              }
            }
          }
          content {
            __typename
            ... on Issue {
              number
              title
              url
              state
              createdAt
              updatedAt
              closedAt
              author { login }
              labels(first: 10) { nodes { name color } }
              parent { number title state url }
              subIssuesSummary { total completed percentCompleted }
              closedByPullRequestsReferences(first: 10, includeClosedPrs: true) {
                nodes {
                  number
                  title
                  url
                  state
                  isDraft
                  reviewDecision
                }
              }
            }
            ... on PullRequest {
              number
              title
              url
              state
              isDraft
              reviewDecision
              createdAt
              updatedAt
              closedAt
              mergedAt
              author { login }
              labels(first: 10) { nodes { name color } }
              closingIssuesReferences(first: 10) {
                nodes {
                  number
                  title
                  state
                  url
                }
              }
            }
            ... on DraftIssue {
              title
              createdAt
              updatedAt
            }
          }
        }
      }
    }
  }
}
"""

RECENT_REPO_QUERY = """
query($owner: String!, $repo: String!) {
  repository(owner: $owner, name: $repo) {
    issues(first: 100, states: OPEN, orderBy: {field: UPDATED_AT, direction: DESC}) {
      nodes {
        number
        title
        url
        state
        createdAt
        updatedAt
        author { login }
        labels(first: 10) { nodes { name color } }
        closedByPullRequestsReferences(first: 5, includeClosedPrs: false) {
          nodes { number title url state isDraft }
        }
      }
    }
    pullRequests(first: 60, states: OPEN, orderBy: {field: UPDATED_AT, direction: DESC}) {
      nodes {
        number
        title
        url
        state
        isDraft
        reviewDecision
        createdAt
        updatedAt
        author { login }
        labels(first: 10) { nodes { name color } }
        files(first: 50) {
          nodes { path }
        }
        closingIssuesReferences(first: 5) {
          nodes { number title state }
        }
      }
    }
  }
}
"""

# Area rules: (area_name, title_keyword_regex, renderer_file_regex)
AREA_RULES: list[tuple[str, re.Pattern[str], re.Pattern[str]]] = [
    (
        "Sky, clouds and weather",
        re.compile(
            r"\b(volumetric cloud|clouds?|weather|skybox|sky dome|overcast|rain|sandstorm|radstorm|sun disc|moon|aurora|stars|sunset|sunrise|twilight)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:sky|cloud\w*|weather\w*)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Fog, air and volumetric light",
        re.compile(
            r"\b(fog|heat haze|haze|volumetric|light beam|window beam|god ?ray|sun ?shaft|aerial|one medium|room volume|near dust|dust storm|scattering)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:fog|shafts|medium\w*|volumetric\w*|haze\w*|beam\w*|rooms)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Reflections and environment light",
        re.compile(
            r"\b(reflection|reflect|ssr|screen[- ]space reflection|cubemap|scene cube|environment light|env light|ibl|specular probe|room probe|water reflection)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:reflection\w*|physical_ibl\w*|ibl\w*|ssr\w*|cubemap\w*|env_light\w*)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Bounce light and ray tracing",
        re.compile(
            r"\b(bounce light|rtgi|ray[- ]?trac\w*|ssgi|ssao|gtao|ambient occlusion|global illumination|emissive light|glow prox|contact ray|rtx)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:rtgi\w*|bounce\w*|ssao|ssgi\w*|gtao\w*|ray\w*)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Shadows",
        re.compile(
            r"\b(shadow|cascade|pcf|pcss|sun shadow|moon shadow|grass shadow|terrain shadow|contact shadow|shadow map|shadow acne)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:shadow\w*|cascade\w*)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Lighting",
        re.compile(
            r"\b(physical lighting|lighting|point light|spot light|directional light|flashlight|pip-?boy light|emittance|macro sky visibility|sunlight|moonlight|dark interior|overbright)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:lights|emittance|flashlight|physical_light\w*)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Colour, HDR and post",
        re.compile(
            r"\b(hdr|tone ?map\w*|bloom|eye adapt\w*|exposure|imagespace|post[- ]?process|color grading|colour grading|vignette|depth of field|dof|motion blur|refraction|scope lens)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:imagespace\w*|post|eye_adapt|hdr\w*|bloom\w*|refraction|scope_lens)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Upscaling and anti-aliasing",
        re.compile(
            r"\b(upscal\w*|fsr|dlss|xess|taa|fxaa|msaa|smaa|anti[- ]?alias\w*|render scale|frame[- ]?gen\w*|bilinear|sharpen\w*)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:fsr\w*|taa\w*|dlss\w*|upscal\w*|frame_gen|fg_presenter|anti_lag)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Water",
        re.compile(
            r"\b(water|underwater|ripple|shoreline|caustic|puddle|river|lake mead)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:water\w*|ripples|underwater)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Terrain",
        re.compile(
            r"\b(terrain|parallax|anti[- ]tiling|grass|tree ?lod|lod|imposter|billboard|draw distance|foliage|horizon mesh)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:terrain\w*|grass\w*|tree\w*|treelod|lod|lodgen|imposters|draw_distance)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Materials and characters",
        re.compile(
            r"\b(pbr|roughness|metallic|normal map|material|shader|specular|texture|mip ?map|dds|alpha[- ]?test|skin|hair|eye mask|stealth field|facegen|glow map|environment map)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:actor_materials|pbr\w*|parallax\w*|texture_swap|effect_shaders|stealth_field|eye_mask|vats_highlight|vats_mask)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Effects and particles",
        re.compile(
            r"\b(particle|decal|muzzle flash|explosion|smoke|fire effect|blood decal|shell casing|tracer|impact fx|effect shader)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:particles|effect_particles|decals|shot_fx)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Performance and memory",
        re.compile(
            r"\b(vram|gpu|frame ?time|fps|stutter|pipeline|shader compil|draw call|occlusion|culling|vulkan|metal|dx12|wgpu|naga|memory budget|render pass|render graph)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:memory_budget|occlusion|pipeline_gate|blit_warm|frame_pace|gpu_poll)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Settings and presets",
        re.compile(
            r"\b(graphics preset|graphics tab|visual preset|graphics setting|quality preset|display mode|fullscreen|borderless|vsync|benchmark)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)(?:graphics|quality|window_mode)\.(?:rs|wgsl|wesl)$", re.IGNORECASE),
    ),
    (
        "Photo mode and tools",
        re.compile(
            r"\b(photo mode|camera path|nvf-viewer|visual tool|tool panel|debug view|wireframe)\b",
            re.IGNORECASE,
        ),
        re.compile(r"(?:^|/)engine/nvf-viewer/|(?:^|/)(?:photo\w*|camera_path\w*)\.rs$", re.IGNORECASE),
    ),
]

# Non-graphics noise terms to prevent false-positive triage hits on purely gameplay/UI/audio issues
NON_GRAPHICS_TITLE_RE = re.compile(
    r"^\[(?:Audio|Sound|Voice|Dialogue|Quest|Script|NVSE|Save|Combat|AI|HUD|UI|Menu|Pip-?Boy|Inventory|Radio|Input|Controller|Keybind)\]",
    re.IGNORECASE,
)

# Files ignored when computing meaningful PR merge-conflict overlaps
NOISY_OVERLAP_FILES = {
    "Cargo.lock",
    "Cargo.toml",
    "engine/Cargo.lock",
    "engine/Cargo.toml",
    "CLAUDE.md",
    "CHANGELOG.md",
    "docs/status.md",
    "docs/owner-review.md",
    "tools/smoke/scenarios.toml",
    # Shared engine entrypoints/plumbing touched by almost every PR
    "engine/nvforever/src/main.rs",
    "engine/nvforever/src/lib.rs",
    "engine/nvforever/src/settings.rs",
    "engine/nvforever/src/dev_aids.rs",
    "engine/nvforever/src/setup.rs",
    "engine/nvforever/src/console_toggles.rs",
    "engine/nvforever/src/world.rs",
    "engine/nvforever/src/worldspace.rs",
}

NOISY_OVERLAP_PREFIXES = (
    "tools/smoke/scenarios/",
    "docs/handoff/",
    "docs/spec-notes/",
)

GENERIC_SHADER_OR_RENDER_PATH_RE = re.compile(
    r"(?:\.(?:wgsl|wesl)$|^engine/vendor/bevy|^engine/nvf-viewer/|^crates/fnv-dds/)",
    re.IGNORECASE,
)


def run_graphql(query: str, variables: dict[str, Any], token: str | None) -> dict[str, Any]:
    payload = json.dumps({"query": query, "variables": variables}).encode("utf-8")
    if token:
        req = urllib.request.Request(
            "https://api.github.com/graphql",
            data=payload,
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
                "User-Agent": "nvforever-graphics-roadmap",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", errors="replace")
            raise RuntimeError(f"GitHub GraphQL HTTP {exc.code}: {body}") from exc
    else:
        proc = subprocess.run(
            ["gh", "api", "graphql", "--input", "-"],
            input=payload,
            capture_output=True,
            check=False,
        )
        if proc.returncode != 0:
            raise RuntimeError(f"gh api graphql failed: {proc.stderr.decode('utf-8', errors='replace')}")
        data = json.loads(proc.stdout.decode("utf-8"))

    if "errors" in data and data["errors"]:
        msgs = "; ".join(e.get("message", str(e)) for e in data["errors"])
        if not data.get("data"):
            raise RuntimeError(f"GraphQL errors: {msgs}")
        print(f"Warning (GraphQL partial): {msgs}", file=sys.stderr)
    return data["data"]


def fetch_external_refs(numbers: list[int], token: str | None) -> dict[int, dict[str, Any]]:
    """Batch-fetch title/state/url/draft/files for referenced issue/PR numbers not on the board."""
    result: dict[int, dict[str, Any]] = {}
    unique = sorted(set(numbers))
    chunk_size = 35
    for start in range(0, len(unique), chunk_size):
        chunk = unique[start : start + chunk_size]
        parts = []
        for n in chunk:
            parts.append(
                f"""
                n_{n}: issueOrPullRequest(number: {n}) {{
                  __typename
                  ... on Issue {{
                    number title url state updatedAt
                  }}
                  ... on PullRequest {{
                    number title url state isDraft reviewDecision updatedAt
                    files(first: 50) {{ nodes {{ path }} }}
                  }}
                }}
                """
            )
        query = (
            "query($owner: String!, $repo: String!) { "
            "repository(owner: $owner, name: $repo) { "
            + "\n".join(parts)
            + " } }"
        )
        data = run_graphql(query, {"owner": REPO_OWNER, "repo": REPO_NAME}, token)
        repo_data = (data or {}).get("repository") or {}
        for n in chunk:
            node = repo_data.get(f"n_{n}")
            if not node:
                continue
            files = [f["path"] for f in ((node.get("files") or {}).get("nodes") or []) if f and f.get("path")]
            result[n] = {
                "number": node["number"],
                "type": node["__typename"],
                "title": node.get("title") or f"#{n}",
                "url": node.get("url") or f"https://github.com/{REPO_OWNER}/{REPO_NAME}/issues/{n}",
                "state": node.get("state") or "OPEN",
                "isDraft": bool(node.get("isDraft", False)),
                "reviewDecision": node.get("reviewDecision"),
                "updatedAt": node.get("updatedAt"),
                "files": files,
            }
    return result


def fetch_pr_files(pr_numbers: list[int], token: str | None) -> dict[int, list[str]]:
    """Batch-fetch changed file paths for open PRs."""
    result: dict[int, list[str]] = {}
    unique = sorted(set(pr_numbers))
    chunk_size = 30
    for start in range(0, len(unique), chunk_size):
        chunk = unique[start : start + chunk_size]
        parts = [
            f"pr_{n}: pullRequest(number: {n}) {{ number state files(first: 60) {{ nodes {{ path }} }} }}"
            for n in chunk
        ]
        query = (
            "query($owner: String!, $repo: String!) { "
            "repository(owner: $owner, name: $repo) { "
            + "\n".join(parts)
            + " } }"
        )
        data = run_graphql(query, {"owner": REPO_OWNER, "repo": REPO_NAME}, token)
        repo_data = (data or {}).get("repository") or {}
        for n in chunk:
            node = repo_data.get(f"pr_{n}")
            if not node:
                continue
            paths = [f["path"] for f in ((node.get("files") or {}).get("nodes") or []) if f and f.get("path")]
            result[n] = paths
    return result


def is_meaningful_overlap_file(path: str) -> bool:
    if path in NOISY_OVERLAP_FILES:
        return False
    return not any(path.startswith(pref) for pref in NOISY_OVERLAP_PREFIXES)


def is_renderer_file(path: str) -> bool:
    if GENERIC_SHADER_OR_RENDER_PATH_RE.search(path):
        return True
    for _, _, file_re in AREA_RULES:
        if file_re.search(path):
            return True
    return False


def classify_graphics_candidate(title: str, files: list[str], labels: list[str]) -> dict[str, Any] | None:
    """Return classification info if an untriaged issue/PR looks graphics-related, else None."""
    area_scores: dict[str, int] = {}
    matched_files: list[str] = []
    matched_keywords: list[str] = []

    for path in files:
        matched_any = False
        for area, _, file_re in AREA_RULES:
            if file_re.search(path):
                area_scores[area] = area_scores.get(area, 0) + 5
                matched_any = True
        if matched_any or GENERIC_SHADER_OR_RENDER_PATH_RE.search(path):
            matched_files.append(path)
            if not matched_any:
                area_scores["Materials and characters"] = area_scores.get("Materials and characters", 0) + 2

    # If it's an issue (no files) with a clearly non-graphics prefix, skip
    if not matched_files and NON_GRAPHICS_TITLE_RE.search(title or ""):
        return None

    for area, kw_re, _ in AREA_RULES:
        hits = list({m.group(0).lower() for m in kw_re.finditer(title or "")})
        if hits:
            area_scores[area] = area_scores.get(area, 0) + 3 * len(hits)
            matched_keywords.extend(hits)

    if not area_scores:
        return None

    best_area = max(area_scores.items(), key=lambda kv: (kv[1], kv[0]))[0]
    score = area_scores[best_area]
    confidence = "high" if (matched_files or score >= 6) else "medium"
    return {
        "suggestedArea": best_area,
        "confidence": confidence,
        "matchedFiles": sorted(set(matched_files))[:10],
        "matchedKeywords": sorted(set(matched_keywords))[:6],
    }


# Patterns where a referenced #num in `Waits on` is NOT a blocker of the current card.
REVERSE_PARKED_RE = re.compile(r"#(\d+)\s+is\s+parked", re.IGNORECASE)
MERGED_VERIFY_RE = re.compile(r"#(\d+)\s+merged\b", re.IGNORECASE)
IMPL_PR_RE = re.compile(r"\b(?:the\s+fix\s+is|the\s+change\s+is|slice\s+\d+\s+is)\s+#(\d+)", re.IGNORECASE)
ANY_REF_RE = re.compile(r"#(\d+)")


def parse_waits_on(
    item_number: int,
    waits_text: str,
    linked_pr_numbers: set[int],
    ignored_refs: set[int],
) -> dict[str, Any]:
    text = (waits_text or "").strip()
    if not text:
        return {
            "raw": "",
            "blocker_refs": [],
            "reverse_parked_refs": [],
            "merged_verify_refs": [],
            "impl_refs": [],
            "prose_only": False,
            "kind": "none",
        }

    reverse_refs = {int(m.group(1)) for m in REVERSE_PARKED_RE.finditer(text)}
    merged_refs = {int(m.group(1)) for m in MERGED_VERIFY_RE.finditer(text)}
    impl_refs = {int(m.group(1)) for m in IMPL_PR_RE.finditer(text)}
    all_refs = [int(m.group(1)) for m in ANY_REF_RE.finditer(text)]

    blocker_refs: list[int] = []
    seen: set[int] = set()
    for ref in all_refs:
        if ref == item_number or ref in seen or ref in ignored_refs:
            continue
        if ref in reverse_refs or ref in merged_refs or ref in impl_refs:
            continue
        if ref in linked_pr_numbers and (
            "fix" in text.lower() or "change" in text.lower() or "slice" in text.lower()
        ):
            impl_refs.add(ref)
            continue
        seen.add(ref)
        blocker_refs.append(ref)

    if blocker_refs:
        kind = "blocked_by_issue"
    elif merged_refs:
        kind = "verify_close"
    elif impl_refs:
        kind = "has_fix_pr"
    elif reverse_refs:
        kind = "prose_note"
    else:
        low = text.lower()
        if "what done looks like" in low:
            kind = "needs_spec"
        elif "maintainer" in low:
            kind = "maintainer_check"
        else:
            kind = "prose_note"

    return {
        "raw": text,
        "blocker_refs": blocker_refs,
        "reverse_parked_refs": sorted(reverse_refs),
        "merged_verify_refs": sorted(merged_refs),
        "impl_refs": sorted(impl_refs),
        "prose_only": len(all_refs) == 0,
        "kind": kind,
    }


def effective_status(board_status: str, gh_state: str) -> tuple[str, bool]:
    state_up = (gh_state or "").upper()
    if state_up in ("CLOSED", "MERGED"):
        return "Done", board_status != "Done"
    return board_status or "Idea", False


def compute_transitive_downstream(edges: list[dict[str, Any]]) -> dict[int, set[int]]:
    adj: dict[int, list[int]] = {}
    for e in edges:
        adj.setdefault(e["from"], []).append(e["to"])

    memo: dict[int, set[int]] = {}

    def dfs(node: int, visiting: set[int]) -> set[int]:
        if node in memo:
            return memo[node]
        if node in visiting:
            return set()
        visiting.add(node)
        out: set[int] = set()
        for nxt in adj.get(node, []):
            out.add(nxt)
            out.update(dfs(nxt, visiting))
        visiting.remove(node)
        memo[node] = out
        return out

    for src in list(adj.keys()):
        dfs(src, set())
    return memo


def build_agent_summary(output: dict[str, Any]) -> str:
    """Render a compact, token-efficient Markdown digest for AI agents."""
    items_by_num = {i["number"]: i for i in output["items"]}
    on_board = [i for i in output["items"] if i["onBoard"]]
    s = output["summary"]
    lines: list[str] = [
        f"# NVForever Graphics Roadmap — Agent Digest",
        f"",
        f"- **Synced:** `{output['fetchedAt']}` from `{output['project']['url']}`",
        f"- **Structured JSON:** `data/board.json` (same directory)",
        f"- **Counts:** {s['totalRoadmap']} roadmap items (`Now`: {s['byRoadmap']['Now']}, `Next`: {s['byRoadmap']['Next']}, `Later`: {s['byRoadmap']['Later']}), {s['totalBacklog']} backlog, {s['totalEdges']} dependency edges, {s['staleOnBoard']} stale on board, {s['needsTriageCount']} untriaged graphics issues/PRs.",
        f"- **Before starting graphics work:** Check your target Area below for active `In review` / `In progress` items and touched files so you do not create conflicting branches off `main`.",
        f"",
    ]

    # Top bottlenecks
    bottlenecks = [
        i for i in output["items"] if i["status"] != "Done" and len(i["transitiveUnlocks"]) >= 2
    ]
    bottlenecks.sort(
        key=lambda x: (-len(x["transitiveRoadmapUnlocks"]), -len(x["transitiveUnlocks"]), x["number"])
    )
    if bottlenecks:
        lines.append("## Active Bottlenecks (land these first)")
        lines.append("")
        for b in bottlenecks[:12]:
            pr_note = ""
            if b["type"] == "PullRequest":
                pr_note = " (Draft PR)" if b["isDraft"] else " (Ready PR)"
            elif b["linkedPrs"]:
                open_prs = [p for p in b["linkedPrs"] if p["state"] == "OPEN"]
                if open_prs:
                    pr_note = " — PRs: " + ", ".join(
                        f"#{p['number']} ({'draft' if p['isDraft'] else 'ready'})" for p in open_prs
                    )
            lines.append(
                f"- **#{b['number']}** [{b['roadmap']} / {b['status']}]{pr_note} — unblocks **{len(b['transitiveUnlocks'])}** ({len(b['transitiveRoadmapUnlocks'])} roadmap): {b['title']}"
            )
            if b.get("changedFiles"):
                lines.append(f"  - Files: `{', '.join(b['changedFiles'][:8])}`" + (" …" if len(b["changedFiles"]) > 8 else ""))
        lines.append("")

    # Active PR file overlaps (untracked conflicts first!)
    untracked_overlaps = [ov for ov in (output.get("fileOverlapPairs") or []) if not ov.get("linkedInGraph")]
    if untracked_overlaps:
        lines.append(f"## Untracked PR File Overlaps ({len(untracked_overlaps)} pairs not yet linked in Waits on)")
        lines.append("")
        for ov in untracked_overlaps[:25]:
            a_tag = "untriaged" if ov["aUntriaged"] else ov["aStatus"]
            b_tag = "untriaged" if ov["bUntriaged"] else ov["bStatus"]
            lines.append(
                f"- **#{ov['a']}** ({a_tag}) <-> **#{ov['b']}** ({b_tag}): {len(ov['sharedFiles'])} shared renderer file(s): `{', '.join(ov['sharedFiles'][:5])}`"
            )
        lines.append("")

    # Per-Area active work & unblocked Ready items
    lines.append("## Active Work & Unblocked Ready by Area")
    lines.append("")
    areas = sorted({i["area"] for i in on_board})
    for area in areas:
        in_area = [i for i in on_board if i["area"] == area and i["status"] != "Done"]
        active = [i for i in in_area if i["status"] in ("In review", "In progress")]
        ready_unb = [i for i in in_area if i["status"] == "Ready" and not i["isBlocked"] and i["roadmap"] != "Not on it"]
        if not active and not ready_unb:
            continue
        lines.append(f"### {area}")
        if active:
            for a in sorted(active, key=lambda x: (0 if x["status"] == "In review" else 1, x["number"])):
                block_str = (
                    f" | waits on {', '.join('#' + str(x) for x in a['activeBlockers'])}"
                    if a["activeBlockers"]
                    else ""
                )
                files_str = (
                    f" | touches `{', '.join(a['changedFiles'][:5])}`"
                    + ("…" if len(a["changedFiles"]) > 5 else "")
                    if a.get("changedFiles")
                    else ""
                )
                lines.append(f"- [{a['status']} · {a['roadmap']}] **#{a['number']}**: {a['title']}{block_str}{files_str}")
        if ready_unb:
            lines.append(
                "- *Unblocked Roadmap Ready:* "
                + ", ".join(f"**#{r['number']}** ({r['roadmap']}: {r['title'][:55]})" for r in ready_unb[:8])
            )
        lines.append("")

    # Untriaged incoming issues & PRs
    triage = output.get("needsTriage") or []
    if triage:
        lines.append(f"## Needs Triage ({len(triage)} recent open graphics issues/PRs not on projects/2)")
        lines.append("")
        for t in triage[:30]:
            kind = "Draft PR" if t["type"] == "PullRequest" and t["isDraft"] else ("PR" if t["type"] == "PullRequest" else "Issue")
            ov_str = ""
            if t["fileOverlaps"]:
                ov_str = " | **FILE OVERLAP with** " + ", ".join(
                    f"#{o['number']} ({len(o['sharedFiles'])} files)" for o in t["fileOverlaps"]
                )
            elif t["activeAreaItems"]:
                ov_str = " | active in area: " + ", ".join(f"#{x['number']}" for x in t["activeAreaItems"][:5])
            lines.append(
                f"- [{kind} · {t['confidence']}] **#{t['number']}** -> *{t['suggestedArea']}*: {t['title']}{ov_str}"
            )
        lines.append("")

    return "\n".join(lines).rstrip() + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch NVForever graphics board + triage data.")
    parser.add_argument("--out-dir", type=Path, default=Path(__file__).resolve().parent.parent / "site" / "data")
    parser.add_argument("--overrides", type=Path, default=Path(__file__).resolve().parent.parent / "overrides.json")
    args = parser.parse_args()

    token = os.environ.get("PROJECT_READ_TOKEN") or os.environ.get("GITHUB_TOKEN") or None

    overrides: dict[str, Any] = {"add_edges": [], "remove_edges": [], "ignore_refs_on": {}}
    if args.overrides.exists():
        overrides = json.loads(args.overrides.read_text(encoding="utf-8"))

    # 1. Paginate all items from Project 2
    all_nodes: list[dict[str, Any]] = []
    project_meta: dict[str, Any] = {}
    cursor: str | None = None
    while True:
        data = run_graphql(
            PROJECT_QUERY,
            {"login": OWNER, "number": PROJECT_NUMBER, "cursor": cursor},
            token,
        )
        proj = ((data or {}).get("user") or {}).get("projectV2")
        if not proj:
            raise RuntimeError(f"Could not load project {OWNER}/projects/{PROJECT_NUMBER}")
        project_meta = {
            "title": proj.get("title") or "NVForever graphics",
            "url": proj.get("url") or f"https://github.com/users/{OWNER}/projects/{PROJECT_NUMBER}",
            "description": proj.get("shortDescription") or "",
            "updatedAt": proj.get("updatedAt"),
            "owner": OWNER,
            "number": PROJECT_NUMBER,
            "repo": f"{REPO_OWNER}/{REPO_NAME}",
        }
        items_conn = proj["items"]
        all_nodes.extend(items_conn.get("nodes") or [])
        page_info = items_conn.get("pageInfo") or {}
        if not page_info.get("hasNextPage"):
            break
        cursor = page_info.get("endCursor")

    # 2. Normalize board items
    items_by_num: dict[int, dict[str, Any]] = {}
    items_list: list[dict[str, Any]] = []
    linked_pr_to_issue: dict[int, int] = {}
    ignore_map = {int(k): set(v) for k, v in (overrides.get("ignore_refs_on") or {}).items()}

    for node in all_nodes:
        if node.get("isArchived"):
            continue
        content = node.get("content") or {}
        ctype = content.get("__typename")
        if ctype not in ("Issue", "PullRequest"):
            continue
        num = content.get("number")
        if not isinstance(num, int):
            continue

        fields: dict[str, Any] = {}
        board_linked_prs: list[dict[str, Any]] = []
        for fv in (node.get("fieldValues") or {}).get("nodes") or []:
            fname = ((fv.get("field") or {}).get("name") or "").strip()
            if not fname:
                continue
            if "name" in fv:
                fields[fname] = fv["name"]
            elif "text" in fv:
                fields[fname] = fv["text"]
            elif "pullRequests" in fv:
                board_linked_prs = (fv.get("pullRequests") or {}).get("nodes") or []

        pr_map: dict[int, dict[str, Any]] = {}
        for pr in board_linked_prs:
            if pr and pr.get("number"):
                pr_map[pr["number"]] = pr
        if ctype == "Issue":
            for pr in ((content.get("closedByPullRequestsReferences") or {}).get("nodes") or []):
                if pr and pr.get("number"):
                    pr_map[pr["number"]] = pr
        linked_prs = [
            {
                "number": p["number"],
                "title": p.get("title") or f"#{p['number']}",
                "url": p.get("url") or f"https://github.com/{REPO_OWNER}/{REPO_NAME}/pull/{p['number']}",
                "state": p.get("state") or "OPEN",
                "isDraft": bool(p.get("isDraft", False)),
                "reviewDecision": p.get("reviewDecision"),
            }
            for p in sorted(pr_map.values(), key=lambda x: x["number"])
        ]
        for lp in linked_prs:
            linked_pr_to_issue[lp["number"]] = num

        closing_issues = []
        if ctype == "PullRequest":
            for ci in ((content.get("closingIssuesReferences") or {}).get("nodes") or []):
                if ci and ci.get("number"):
                    closing_issues.append(
                        {
                            "number": ci["number"],
                            "title": ci.get("title") or f"#{ci['number']}",
                            "state": ci.get("state") or "OPEN",
                            "url": ci.get("url") or f"https://github.com/{REPO_OWNER}/{REPO_NAME}/issues/{ci['number']}",
                        }
                    )

        board_status = fields.get("Status") or "Idea"
        gh_state = content.get("state") or "OPEN"
        eff_status, stale = effective_status(board_status, gh_state)
        waits_raw = fields.get("Waits on") or ""
        parsed_waits = parse_waits_on(
            num,
            waits_raw,
            set(pr_map.keys()),
            ignore_map.get(num, set()),
        )

        item = {
            "number": num,
            "type": ctype,
            "title": content.get("title") or fields.get("Title") or f"#{num}",
            "url": content.get("url") or f"https://github.com/{REPO_OWNER}/{REPO_NAME}/issues/{num}",
            "ghState": gh_state,
            "isDraft": bool(content.get("isDraft", False)) if ctype == "PullRequest" else False,
            "reviewDecision": content.get("reviewDecision") if ctype == "PullRequest" else None,
            "author": ((content.get("author") or {}).get("login") or ""),
            "labels": [
                {"name": l["name"], "color": l.get("color", "666666")}
                for l in ((content.get("labels") or {}).get("nodes") or [])
                if l
            ],
            "updatedAt": content.get("updatedAt"),
            "boardStatus": board_status,
            "status": eff_status,
            "staleOnBoard": stale,
            "area": fields.get("Area") or "Uncategorized",
            "roadmap": fields.get("Roadmap") or "Not on it",
            "waitsOn": parsed_waits,
            "linkedPrs": linked_prs,
            "closingIssues": closing_issues,
            "parent": content.get("parent") if ctype == "Issue" else None,
            "subIssuesSummary": content.get("subIssuesSummary") if ctype == "Issue" else None,
            "onBoard": True,
            "changedFiles": [],
            "fileOverlaps": [],
        }
        items_by_num[num] = item
        items_list.append(item)

    # 3. Fetch external referenced issues/PRs
    referenced_external: set[int] = set()
    for item in items_list:
        for key in ("blocker_refs", "merged_verify_refs", "impl_refs"):
            for ref in item["waitsOn"][key]:
                if ref not in items_by_num:
                    referenced_external.add(ref)
    external_nodes = fetch_external_refs(list(referenced_external), token) if referenced_external else {}

    # 4. Build dependency edges
    edges_set: set[tuple[int, int]] = set()
    edges: list[dict[str, Any]] = []

    def add_edge(src: int, dst: int, source: str) -> None:
        if src == dst or (src, dst) in edges_set or (dst, src) in edges_set:
            return
        edges_set.add((src, dst))
        edges.append({"from": src, "to": dst, "source": source})

    for item in items_list:
        dst = item["number"]
        for src in item["waitsOn"]["blocker_refs"]:
            add_edge(src, dst, "waits_on")
        for parked in item["waitsOn"]["reverse_parked_refs"]:
            if parked in items_by_num:
                add_edge(dst, parked, "reverse_parked")
        if item.get("parent") and isinstance(item["parent"].get("number"), int):
            pnum = item["parent"]["number"]
            if pnum in items_by_num:
                add_edge(dst, pnum, "sub_issue")

    remove_pairs = {(int(e["from"]), int(e["to"])) for e in (overrides.get("remove_edges") or [])}
    if remove_pairs:
        edges = [e for e in edges if (e["from"], e["to"]) not in remove_pairs]
        edges_set -= remove_pairs
    for e in overrides.get("add_edges") or []:
        add_edge(int(e["from"]), int(e["to"]), "override")

    edge_externals = {e["from"] for e in edges if e["from"] not in items_by_num} | {
        e["to"] for e in edges if e["to"] not in items_by_num
    }
    for num in sorted(edge_externals):
        ext = external_nodes.get(num)
        if ext:
            eff_st = (
                "Done"
                if ext["state"] in ("CLOSED", "MERGED")
                else ("In review" if ext["type"] == "PullRequest" and not ext["isDraft"] else "In progress")
            )
            items_by_num[num] = {
                "number": num,
                "type": ext["type"],
                "title": ext["title"],
                "url": ext["url"],
                "ghState": ext["state"],
                "isDraft": ext["isDraft"],
                "reviewDecision": ext.get("reviewDecision"),
                "author": "",
                "labels": [],
                "updatedAt": ext.get("updatedAt"),
                "boardStatus": "External",
                "status": eff_st,
                "staleOnBoard": False,
                "area": "External (off-board)",
                "roadmap": "External",
                "waitsOn": parse_waits_on(num, "", set(), set()),
                "linkedPrs": [],
                "closingIssues": [],
                "parent": None,
                "subIssuesSummary": None,
                "onBoard": False,
                "changedFiles": ext.get("files") or [],
                "fileOverlaps": [],
            }

    # 5. Fetch changed files for all active open PRs associated with board items
    open_board_pr_nums: set[int] = set()
    for item in items_by_num.values():
        if item["type"] == "PullRequest" and item["ghState"] == "OPEN":
            open_board_pr_nums.add(item["number"])
        for lp in item["linkedPrs"]:
            if lp["state"] == "OPEN":
                open_board_pr_nums.add(lp["number"])
    pr_files_map = fetch_pr_files(list(open_board_pr_nums), token) if open_board_pr_nums else {}

    # Attach changed files to board items (union of PR's own files or its open linked PRs' files)
    for item in items_by_num.values():
        fset: set[str] = set(item.get("changedFiles") or [])
        if item["type"] == "PullRequest" and item["number"] in pr_files_map:
            fset.update(pr_files_map[item["number"]])
        for lp in item["linkedPrs"]:
            if lp["number"] in pr_files_map:
                lp["changedFiles"] = pr_files_map[lp["number"]]
                fset.update(pr_files_map[lp["number"]])
        # Sort renderer files first for readability
        item["changedFiles"] = sorted(fset, key=lambda p: (not is_renderer_file(p), p))

    # 6. Compute transitive downstream impact & active blockers
    downstream_all = compute_transitive_downstream(edges)
    direct_blockers: dict[int, list[int]] = {}
    direct_unlocks: dict[int, list[int]] = {}
    for e in edges:
        direct_blockers.setdefault(e["to"], []).append(e["from"])
        direct_unlocks.setdefault(e["from"], []).append(e["to"])

    for num, item in items_by_num.items():
        b_list = sorted(set(direct_blockers.get(num, [])))
        u_list = sorted(set(direct_unlocks.get(num, [])))
        active_b = [b for b in b_list if items_by_num.get(b, {}).get("status") != "Done"]
        trans_u = sorted(
            u for u in downstream_all.get(num, set()) if items_by_num.get(u, {}).get("status") != "Done"
        )
        trans_roadmap_u = [
            u for u in trans_u if items_by_num.get(u, {}).get("roadmap") in ("Now", "Next", "Later")
        ]
        item["directBlockers"] = b_list
        item["activeBlockers"] = active_b
        item["directUnlocks"] = u_list
        item["transitiveUnlocks"] = trans_u
        item["transitiveRoadmapUnlocks"] = trans_roadmap_u
        item["isBlocked"] = len(active_b) > 0

        enriched_refs = {}
        for ref in set(item["waitsOn"]["impl_refs"] + item["waitsOn"]["merged_verify_refs"]):
            info = items_by_num.get(ref) or external_nodes.get(ref)
            if info:
                enriched_refs[str(ref)] = {
                    "number": ref,
                    "title": info.get("title", f"#{ref}"),
                    "url": info.get("url", f"https://github.com/{REPO_OWNER}/{REPO_NAME}/issues/{ref}"),
                    "state": info.get("ghState") or info.get("state") or "OPEN",
                    "isDraft": bool(info.get("isDraft", False)),
                }
        item["waitsOn"]["resolvedRefs"] = enriched_refs

    # 7. Fetch recent untriaged open issues & PRs from the upstream repo
    recent_data = run_graphql(RECENT_REPO_QUERY, {"owner": REPO_OWNER, "repo": REPO_NAME}, token)
    repo_recent = (recent_data or {}).get("repository") or {}
    recent_issues = ((repo_recent.get("issues") or {}).get("nodes")) or []
    recent_prs = ((repo_recent.get("pullRequests") or {}).get("nodes")) or []

    # Active board items grouped by Area (for instant overlap suggestions)
    active_by_area: dict[str, list[dict[str, Any]]] = {}
    for item in items_by_num.values():
        if item["onBoard"] and item["status"] in ("In review", "In progress"):
            active_by_area.setdefault(item["area"], []).append(
                {
                    "number": item["number"],
                    "title": item["title"],
                    "url": item["url"],
                    "status": item["status"],
                    "roadmap": item["roadmap"],
                    "unblocks": len(item["transitiveUnlocks"]),
                }
            )
    for area_list in active_by_area.values():
        area_list.sort(key=lambda x: (-x["unblocks"], 0 if x["status"] == "In review" else 1, x["number"]))

    # Build Needs Triage list (recent open graphics issues/PRs not already on board or closing a board card)
    needs_triage: list[dict[str, Any]] = []
    board_numbers = {i["number"] for i in items_list}

    for pr in recent_prs:
        num = pr["number"]
        if num in board_numbers or num in linked_pr_to_issue:
            continue
        closing_nums = [c["number"] for c in ((pr.get("closingIssuesReferences") or {}).get("nodes") or []) if c]
        if any(cn in board_numbers for cn in closing_nums):
            # Already implementing a card on the board!
            continue
        files = [f["path"] for f in ((pr.get("files") or {}).get("nodes") or []) if f and f.get("path")]
        label_names = [l["name"] for l in ((pr.get("labels") or {}).get("nodes") or []) if l]
        cls = classify_graphics_candidate(pr.get("title") or "", files, label_names)
        if not cls:
            continue
        needs_triage.append(
            {
                "number": num,
                "type": "PullRequest",
                "title": pr.get("title") or f"#{num}",
                "url": pr.get("url"),
                "isDraft": bool(pr.get("isDraft", False)),
                "reviewDecision": pr.get("reviewDecision"),
                "author": ((pr.get("author") or {}).get("login") or ""),
                "createdAt": pr.get("createdAt"),
                "updatedAt": pr.get("updatedAt"),
                "labels": [
                    {"name": l["name"], "color": l.get("color", "666666")}
                    for l in ((pr.get("labels") or {}).get("nodes") or [])
                    if l
                ],
                "suggestedArea": cls["suggestedArea"],
                "confidence": cls["confidence"],
                "matchedFiles": cls["matchedFiles"],
                "matchedKeywords": cls["matchedKeywords"],
                "changedFiles": sorted(files, key=lambda p: (not is_renderer_file(p), p)),
                "activeAreaItems": active_by_area.get(cls["suggestedArea"], [])[:8],
                "fileOverlaps": [],
            }
        )

    for iss in recent_issues:
        num = iss["number"]
        if num in board_numbers:
            continue
        label_names = [l["name"] for l in ((iss.get("labels") or {}).get("nodes") or []) if l]
        cls = classify_graphics_candidate(iss.get("title") or "", [], label_names)
        if not cls:
            continue
        open_prs = [
            {
                "number": p["number"],
                "title": p.get("title") or f"#{p['number']}",
                "url": p.get("url"),
                "state": p.get("state") or "OPEN",
                "isDraft": bool(p.get("isDraft", False)),
            }
            for p in ((iss.get("closedByPullRequestsReferences") or {}).get("nodes") or [])
            if p
        ]
        needs_triage.append(
            {
                "number": num,
                "type": "Issue",
                "title": iss.get("title") or f"#{num}",
                "url": iss.get("url"),
                "isDraft": False,
                "reviewDecision": None,
                "author": ((iss.get("author") or {}).get("login") or ""),
                "createdAt": iss.get("createdAt"),
                "updatedAt": iss.get("updatedAt"),
                "labels": [
                    {"name": l["name"], "color": l.get("color", "666666")}
                    for l in ((iss.get("labels") or {}).get("nodes") or [])
                    if l
                ],
                "linkedPrs": open_prs,
                "suggestedArea": cls["suggestedArea"],
                "confidence": cls["confidence"],
                "matchedFiles": [],
                "matchedKeywords": cls["matchedKeywords"],
                "changedFiles": [],
                "activeAreaItems": active_by_area.get(cls["suggestedArea"], [])[:8],
                "fileOverlaps": [],
            }
        )

    # 8. Compute file-level overlaps across ALL active open board items + untriaged PRs
    # Map each meaningful file path -> list of active entries
    overlap_entries: list[dict[str, Any]] = []
    for item in items_by_num.values():
        if item["status"] == "Done":
            continue
        meaningful = [f for f in item.get("changedFiles", []) if is_meaningful_overlap_file(f)]
        if meaningful:
            overlap_entries.append(
                {
                    "number": item["number"],
                    "title": item["title"],
                    "url": item["url"],
                    "status": item["status"],
                    "area": item["area"],
                    "untriaged": False,
                    "files": set(meaningful),
                    "target": item,
                }
            )
    for t in needs_triage:
        if t["type"] != "PullRequest":
            continue
        meaningful = [f for f in t.get("changedFiles", []) if is_meaningful_overlap_file(f)]
        if meaningful:
            overlap_entries.append(
                {
                    "number": t["number"],
                    "title": t["title"],
                    "url": t["url"],
                    "status": "Draft PR" if t["isDraft"] else "Ready PR",
                    "area": t["suggestedArea"],
                    "untriaged": True,
                    "files": set(meaningful),
                    "target": t,
                }
            )

    # Check if two items are already linked in the dependency graph (direct or transitive)
    def are_linked(num_a: int, num_b: int) -> bool:
        return num_b in downstream_all.get(num_a, set()) or num_a in downstream_all.get(num_b, set())

    file_overlap_pairs: list[dict[str, Any]] = []
    for i_idx in range(len(overlap_entries)):
        ea = overlap_entries[i_idx]
        for j_idx in range(i_idx + 1, len(overlap_entries)):
            eb = overlap_entries[j_idx]
            shared = sorted(
                ea["files"] & eb["files"],
                key=lambda p: (not is_renderer_file(p), p),
            )
            # Only flag overlaps that include at least one renderer/shader file (avoid non-graphics noise)
            if not shared or not any(is_renderer_file(p) for p in shared):
                continue
            linked = (not ea["untriaged"] and not eb["untriaged"]) and are_linked(ea["number"], eb["number"])
            ea["target"]["fileOverlaps"].append(
                {
                    "number": eb["number"],
                    "title": eb["title"],
                    "url": eb["url"],
                    "status": eb["status"],
                    "untriaged": eb["untriaged"],
                    "linkedInGraph": linked,
                    "sharedFiles": shared,
                }
            )
            eb["target"]["fileOverlaps"].append(
                {
                    "number": ea["number"],
                    "title": ea["title"],
                    "url": ea["url"],
                    "status": ea["status"],
                    "untriaged": ea["untriaged"],
                    "linkedInGraph": linked,
                    "sharedFiles": shared,
                }
            )
            file_overlap_pairs.append(
                {
                    "a": ea["number"],
                    "aTitle": ea["title"],
                    "aUrl": ea["url"],
                    "aStatus": ea["status"],
                    "aUntriaged": ea["untriaged"],
                    "b": eb["number"],
                    "bTitle": eb["title"],
                    "bUrl": eb["url"],
                    "bStatus": eb["status"],
                    "bUntriaged": eb["untriaged"],
                    "linkedInGraph": linked,
                    "sharedFiles": shared,
                }
            )

    for e in overlap_entries:
        e["target"]["fileOverlaps"].sort(key=lambda x: (x["linkedInGraph"], -len(x["sharedFiles"]), x["number"]))
    file_overlap_pairs.sort(key=lambda x: (x["linkedInGraph"], -len(x["sharedFiles"]), x["a"], x["b"]))

    # Sort Needs Triage: file overlaps first, then PRs before issues, then high confidence, then newest updated
    needs_triage.sort(
        key=lambda x: (
            0 if x["fileOverlaps"] else 1,
            0 if x["type"] == "PullRequest" else 1,
            0 if x["confidence"] == "high" else 1,
            -(int(dt.datetime.fromisoformat(x["updatedAt"].replace("Z", "+00:00")).timestamp()) if x.get("updatedAt") else 0),
        )
    )

    all_items_sorted = sorted(items_by_num.values(), key=lambda x: (not x["onBoard"], x["number"]))
    on_board = [i for i in all_items_sorted if i["onBoard"]]
    roadmap_items = [i for i in on_board if i["roadmap"] in ("Now", "Next", "Later")]

    summary = {
        "totalOnBoard": len(on_board),
        "totalRoadmap": len(roadmap_items),
        "totalBacklog": len(on_board) - len(roadmap_items),
        "externalLinked": len(all_items_sorted) - len(on_board),
        "totalEdges": len(edges),
        "staleOnBoard": sum(1 for i in on_board if i["staleOnBoard"]),
        "needsTriageCount": len(needs_triage),
        "fileOverlapCount": len(file_overlap_pairs),
        "byRoadmap": {
            h: sum(1 for i in on_board if i["roadmap"] == h)
            for h in ("Now", "Next", "Later", "Not on it")
        },
        "roadmapByStatus": {
            s: sum(1 for i in roadmap_items if i["status"] == s)
            for s in ("In review", "In progress", "Ready", "Idea", "Done")
        },
        "areas": sorted({i["area"] for i in on_board}),
    }

    output = {
        "fetchedAt": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "project": project_meta,
        "summary": summary,
        "items": all_items_sorted,
        "edges": edges,
        "needsTriage": needs_triage,
        "fileOverlapPairs": file_overlap_pairs,
    }

    args.out_dir.mkdir(parents=True, exist_ok=True)
    json_path = args.out_dir / "board.json"
    js_path = args.out_dir / "board.js"
    md_path = args.out_dir / "agent-summary.md"

    json_text = json.dumps(output, indent=2, ensure_ascii=False)
    json_path.write_text(json_text + "\n", encoding="utf-8")
    js_path.write_text(f"window.__NVF_BOARD_DATA__ = {json_text};\n", encoding="utf-8")
    md_path.write_text(build_agent_summary(output), encoding="utf-8")

    print(
        f"Wrote {json_path} + {md_path.name}: "
        f"{summary['totalOnBoard']} board ({summary['totalRoadmap']} roadmap), "
        f"{summary['totalEdges']} edges, {summary['staleOnBoard']} stale, "
        f"{summary['needsTriageCount']} needs-triage, {summary['fileOverlapCount']} PR file-overlap pairs"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
