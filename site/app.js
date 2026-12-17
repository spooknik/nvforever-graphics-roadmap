(() => {
  "use strict";

  const STATUS_ORDER = ["In review", "In progress", "Ready", "Idea", "Done", "External"];
  const HORIZONS = ["Now", "Next", "Later"];
  const STATUS_COLOR = {
    "Done": "var(--st-done)",
    "In review": "var(--st-review)",
    "In progress": "var(--st-progress)",
    "Ready": "var(--st-ready)",
    "Idea": "var(--st-idea)",
    "External": "var(--st-external)",
  };
  const HORIZON_COLOR = {
    "Now": "var(--h-now)",
    "Next": "var(--h-next)",
    "Later": "var(--h-later)",
    "Not on it": "var(--h-backlog)",
    "External": "var(--st-external)",
  };

  let DATA = null;
  let ITEMS = new Map();
  let ACTIVE_VIEW = "overview";
  let SELECTED = null;

  const state = {
    overview: {
      groupBy: "area",
      area: "",
      status: "",
      search: "",
      hideDone: true,
      onlyUnblocked: false,
      onlyBlocked: false,
      collapsed: new Set(),
    },
    graph: {
      scope: "roadmap", // roadmap | now | all
      area: "",
      search: "",
      connectedOnly: true,
      hideDone: false,
      simplify: true,
      direction: "RIGHT", // RIGHT | DOWN
      transform: { x: 24, y: 24, k: 1 },
      layoutNodes: new Map(),
      lastRenderedIds: new Set(),
      lastSize: { w: 1200, h: 800 },
    },
    backlog: {
      horizon: "",
      area: "",
      status: "",
      search: "",
      hideDone: true,
      staleOnly: false,
      readyUnblocked: false,
    },
    triage: {
      type: "all", // all | PullRequest | Issue | overlap
      area: "",
      search: "",
      highOnly: false,
    },
    waiting: {
      hideLinkedOverlaps: true,
    },
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cleanCardTitle(title) {
    return String(title || "")
      .replace(/^\[(?:Feature|Bug|Performance|Post\s+[\d.]+|Plan|Docs|Enhancement)\]\s*/i, "")
      .trim();
  }

  function statusClass(st) {
    return "st-" + String(st || "Idea").replace(/\s+/g, "-");
  }

  function relTime(iso) {
    if (!iso) return "unknown";
    const diffSec = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
    if (diffSec < 60) return "just now";
    const m = Math.round(diffSec / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.round(m / 60);
    if (h < 48) return `${h}h ago`;
    return `${Math.round(h / 24)}d ago`;
  }

  function pillStatus(st) {
    return `<span class="pill ${statusClass(st)}"><span class="dot"></span>${esc(st)}</span>`;
  }

  function renderPrPills(item) {
    const out = [];
    if (item.type === "PullRequest") {
      const cls = item.ghState === "MERGED" ? "merged" : item.isDraft ? "draft" : "";
      const lbl = item.ghState === "MERGED" ? "PR Merged" : item.isDraft ? "Draft PR" : "PR Ready";
      out.push(`<span class="pill pill-pr ${cls}">${lbl}</span>`);
    }
    for (const pr of item.linkedPrs || []) {
      const cls = pr.state === "MERGED" ? "merged" : pr.isDraft ? "draft" : "";
      const lbl = pr.state === "MERGED" ? `#${pr.number} merged` : pr.isDraft ? `#${pr.number} draft` : `#${pr.number} ready`;
      out.push(
        `<a class="pill pill-pr ${cls}" href="${esc(pr.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(lbl)}</a>`
      );
    }
    return out.join("");
  }

  // ---------------- Theme ----------------
  function initTheme() {
    const saved = localStorage.getItem("nvf-roadmap-theme") || "dark";
    applyTheme(saved);
    $("#themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      localStorage.setItem("nvf-roadmap-theme", cur);
      applyTheme(cur);
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    $("#themeToggle").textContent = theme === "light" ? "Dark mode" : "Light mode";
  }

  // ---------------- Data Loading ----------------
  async function loadData() {
    // Prefer live HTTP fetch when served over http(s); fall back to window.__NVF_BOARD_DATA__ for file://
    if (location.protocol.startsWith("http")) {
      try {
        const res = await fetch(`data/board.json?t=${Date.now()}`);
        if (res.ok) return await res.json();
      } catch (e) {
        console.warn("fetch data/board.json failed, using bundled fallback", e);
      }
    }
    if (window.__NVF_BOARD_DATA__) return window.__NVF_BOARD_DATA__;
    throw new Error("Could not load board data. Run `python scripts/fetch_board.py` first.");
  }

  // ---------------- View switching ----------------
  function switchView(view) {
    ACTIVE_VIEW = view;
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === view));
    $$(".view-pane").forEach((p) => p.classList.toggle("hidden", p.id !== `view-${view}`));
    if (view === "graph") {
      renderGraph();
    } else if (view === "overview") {
      renderOverview();
    } else if (view === "waiting") {
      renderWaiting();
    } else if (view === "triage") {
      renderTriage();
    } else if (view === "backlog") {
      renderBacklog();
    }
  }

  function jumpToGraphNode(num) {
    const item = ITEMS.get(num);
    if (!item) return;
    // Automatically widen graph scope if the target node is hidden by current graph filters
    if (item.roadmap === "Not on it") {
      state.graph.scope = "all";
    } else if (item.roadmap !== "Now" && state.graph.scope === "now") {
      state.graph.scope = "roadmap";
    }
    if (item.status === "Done" && state.graph.hideDone) {
      state.graph.hideDone = false;
      $("#grHideDone").checked = false;
    }
    if (state.graph.area && item.area !== state.graph.area) {
      state.graph.area = "";
      $("#grArea").value = "";
    }
    const hasEdge = (item.directBlockers?.length || 0) + (item.directUnlocks?.length || 0) > 0;
    if (!hasEdge && state.graph.connectedOnly) {
      state.graph.connectedOnly = false;
      $("#grConnected").checked = false;
    }
    syncGraphToolbar();
    SELECTED = num;
    openDrawer(num);
    switchView("graph");
  }

  function syncGraphToolbar() {
    $$("#grScopeSeg button").forEach((b) => b.classList.toggle("active", b.dataset.scope === state.graph.scope));
    $$("#grDirSeg button").forEach((b) => b.classList.toggle("active", b.dataset.dir === state.graph.direction));
  }

  // ---------------- Inspector Drawer ----------------
  function openDrawer(num) {
    const item = ITEMS.get(num);
    if (!item) return;
    SELECTED = num;
    $("#drawer").classList.remove("closed");
    $("#drawerNum").textContent = `#${item.number} · ${item.type === "PullRequest" ? "Pull Request" : "Issue"}`;
    $("#drawerTitle").textContent = item.title;

    const blockers = (item.directBlockers || []).map((n) => ITEMS.get(n)).filter(Boolean);
    const directUnlocks = (item.directUnlocks || []).map((n) => ITEMS.get(n)).filter(Boolean);
    const transUnlocks = (item.transitiveUnlocks || []).map((n) => ITEMS.get(n)).filter(Boolean);

    const pills = [
      pillStatus(item.status),
      `<span class="pill" style="color:${HORIZON_COLOR[item.roadmap] || "var(--muted)"}">${esc(item.roadmap)}</span>`,
      `<span class="pill">${esc(item.area)}</span>`,
    ];
    if (item.staleOnBoard) {
      pills.push(`<span class="pill pill-stale">Stale on board (was ${esc(item.boardStatus)})</span>`);
    }
    if (item.isBlocked) {
      pills.push(`<span class="pill pill-warn">Blocked by ${item.activeBlockers.length}</span>`);
    }
    if (transUnlocks.length > 0 && item.status !== "Done") {
      pills.push(`<span class="pill pill-accent">Unblocks ${transUnlocks.length}</span>`);
    }

    const prHtml = renderPrPills(item);
    const subSum = item.subIssuesSummary;

    const refButton = (ref) => `
      <button class="d-ref" type="button" data-focus="${ref.number}">
        <span class="dot" style="background:${STATUS_COLOR[ref.status] || "var(--muted)"}"></span>
        <span class="num-link">#${ref.number}</span>
        <span class="r-title">${esc(cleanCardTitle(ref.title))}</span>
        <span class="pill ${statusClass(ref.status)}">${esc(ref.status)}</span>
      </button>`;

    const resolvedExtra = Object.values(item.waitsOn?.resolvedRefs || {});

    $("#drawerBody").innerHTML = `
      <div class="d-section">
        <div class="d-pills">${pills.join("")}</div>
      </div>

      <div class="d-section" style="display:flex; gap:8px; flex-wrap:wrap;">
        <a class="ghost-btn" href="${esc(item.url)}" target="_blank" rel="noopener">Open on GitHub ↗</a>
        ${ACTIVE_VIEW !== "graph" ? `<button class="ghost-btn" id="drawerJumpGraph" type="button">Show on Dependency Map</button>` : ""}
        ${item.author ? `<span class="sync-pill">by @${esc(item.author)}</span>` : ""}
        ${item.updatedAt ? `<span class="sync-pill">updated ${relTime(item.updatedAt)}</span>` : ""}
      </div>

      ${prHtml ? `<div class="d-section"><h4>Linked Pull Requests</h4><div class="d-pills">${prHtml}</div></div>` : ""}

      ${
        subSum && subSum.total > 0
          ? `<div class="d-section"><h4>Sub-issues</h4><div class="d-waits">${subSum.completed} / ${subSum.total} completed (${subSum.percentCompleted}%)</div></div>`
          : ""
      }

      ${
        item.waitsOn?.raw
          ? `<div class="d-section">
              <h4>Waits on (from board)</h4>
              <div class="d-waits">${esc(item.waitsOn.raw)}</div>
              ${
                resolvedExtra.length
                  ? `<div class="d-pills" style="margin-top:6px">${resolvedExtra
                      .map(
                        (r) =>
                          `<a class="pill pill-pr ${r.state === "MERGED" || r.state === "CLOSED" ? "merged" : r.isDraft ? "draft" : ""}" href="${esc(r.url)}" target="_blank" rel="noopener">#${r.number} (${esc(r.state.toLowerCase())}) ↗</a>`
                      )
                      .join("")}</div>`
                  : ""
              }
            </div>`
          : ""
      }

      <div class="d-section">
        <h4>Blocked by (${blockers.length})</h4>
        ${
          blockers.length
            ? `<div class="d-list">${blockers.map(refButton).join("")}</div>`
            : `<div style="color:var(--muted); font-size:12.5px">No issue blockers parsed.</div>`
        }
      </div>

      <div class="d-section">
        <h4>Directly unblocks (${directUnlocks.length})</h4>
        ${
          directUnlocks.length
            ? `<div class="d-list">${directUnlocks.map(refButton).join("")}</div>`
            : `<div style="color:var(--muted); font-size:12.5px">Nothing depends directly on this item.</div>`
        }
      </div>

      ${
        transUnlocks.length > directUnlocks.length
          ? `<div class="d-section">
              <h4>Full downstream open chain (${transUnlocks.length})</h4>
              <div class="d-list">${transUnlocks.map(refButton).join("")}</div>
            </div>`
          : ""
      }

      ${
        (item.fileOverlaps || []).length
          ? `<div class="d-section">
              <h4>PR File Overlaps (${item.fileOverlaps.length})</h4>
              <div class="d-list">
                ${item.fileOverlaps
                  .slice(0, 8)
                  .map(
                    (ov) => `
                  <div class="d-waits" style="display:flex; flex-direction:column; gap:4px;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <a class="num-link" href="${esc(ov.url)}" target="_blank" rel="noopener">#${ov.number} ↗</a>
                      <span class="pill ${ov.linkedInGraph ? "" : "pill-warn"}">${ov.linkedInGraph ? "stacked" : "untracked overlap"}</span>
                      ${ov.untriaged ? `<span class="pill pill-stale">not on board</span>` : ""}
                      <span style="font-size:11.5px; color:var(--muted)">${ov.sharedFiles.length} shared</span>
                    </div>
                    <div style="font-size:12px">${esc(cleanCardTitle(ov.title))}</div>
                    <div style="font:400 11px/1.4 var(--mono); color:var(--muted)">${esc(ov.sharedFiles.slice(0, 4).join(", "))}${ov.sharedFiles.length > 4 ? ` (+${ov.sharedFiles.length - 4} more)` : ""}</div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      ${
        (item.changedFiles || []).length
          ? `<div class="d-section">
              <h4>Changed Files (${item.changedFiles.length})</h4>
              <div class="code-list">${item.changedFiles.map((f) => esc(f)).join("<br>")}</div>
            </div>`
          : ""
      }
    `;

    $$("#drawerBody .d-ref").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.focus);
        if (ACTIVE_VIEW === "graph") {
          focusNodeOnGraph(target, true);
        } else {
          openDrawer(target);
        }
      });
    });

    const jumpBtn = $("#drawerJumpGraph");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => jumpToGraphNode(item.number));
    }

    if (ACTIVE_VIEW === "graph") {
      applyGraphHighlight();
    }
  }

  function closeDrawer() {
    SELECTED = null;
    $("#drawer").classList.add("closed");
    if (ACTIVE_VIEW === "graph") applyGraphHighlight();
  }

  // ---------------- VIEW 1: OVERVIEW ----------------
  function renderOverview() {
    const onBoard = DATA.items.filter((i) => i.onBoard);
    const roadmap = onBoard.filter((i) => HORIZONS.includes(i.roadmap));

    const cntReview = roadmap.filter((i) => i.status === "In review").length;
    const cntProg = roadmap.filter((i) => i.status === "In progress").length;
    const cntReadyUnb = roadmap.filter((i) => i.status === "Ready" && !i.isBlocked).length;
    const cntBlocked = roadmap.filter((i) => i.status !== "Done" && i.isBlocked).length;
    const cntDone = roadmap.filter((i) => i.status === "Done").length;
    const cntStale = DATA.summary.staleOnBoard;

    $("#kpiRow").innerHTML = `
      <div class="kpi k-review"><div class="val">${cntReview}</div><div class="lbl">In review (roadmap)</div></div>
      <div class="kpi k-progress"><div class="val">${cntProg}</div><div class="lbl">In progress (roadmap)</div></div>
      <div class="kpi k-ready"><div class="val">${cntReadyUnb}</div><div class="lbl">Ready &amp; unblocked</div></div>
      <div class="kpi k-blocked"><div class="val">${cntBlocked}</div><div class="lbl">Waiting on blockers</div></div>
      <div class="kpi k-done"><div class="val">${cntDone}</div><div class="lbl">Done (live GitHub)</div></div>
      <div class="kpi k-stale"><div class="val">${cntStale}</div><div class="lbl">Stale board cards</div></div>
    `;

    // Top 5 active bottlenecks
    const bottlenecks = DATA.items
      .filter((i) => i.status !== "Done" && i.transitiveUnlocks.length >= 2)
      .sort((a, b) => b.transitiveRoadmapUnlocks.length - a.transitiveRoadmapUnlocks.length || b.transitiveUnlocks.length - a.transitiveUnlocks.length)
      .slice(0, 5);

    if (bottlenecks.length) {
      $("#bottleneckStrip").style.display = "flex";
      $("#bottleneckStrip").innerHTML =
        `<span class="strip-label">Top bottlenecks</span>` +
        bottlenecks
          .map(
            (b) => `
          <button class="bn-chip" type="button" data-jump="${b.number}" title="${esc(b.title)}">
            <span class="dot" style="background:${STATUS_COLOR[b.status]}"></span>
            <span class="num">#${b.number}</span>
            <span>${esc(cleanCardTitle(b.title).slice(0, 38))}${cleanCardTitle(b.title).length > 38 ? "…" : ""}</span>
            <span class="unb">unblocks ${b.transitiveUnlocks.length}</span>
          </button>`
          )
          .join("");
      $$("#bottleneckStrip .bn-chip").forEach((btn) =>
        btn.addEventListener("click", () => jumpToGraphNode(Number(btn.dataset.jump)))
      );
    } else {
      $("#bottleneckStrip").style.display = "none";
    }

    // Filtered roadmap items
    const q = state.overview.search.trim().toLowerCase();
    const filtered = roadmap.filter((i) => {
      if (state.overview.hideDone && i.status === "Done") return false;
      if (state.overview.area && i.area !== state.overview.area) return false;
      if (state.overview.status && i.status !== state.overview.status) return false;
      if (state.overview.onlyUnblocked && i.isBlocked) return false;
      if (state.overview.onlyBlocked && !i.isBlocked) return false;
      if (q) {
        const hay = `#${i.number} ${i.title} ${i.area} ${i.waitsOn?.raw || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const blocks = HORIZONS.map((h) => {
      const allInH = roadmap.filter((i) => i.roadmap === h);
      const visInH = filtered.filter((i) => i.roadmap === h);
      const total = allInH.length || 1;
      const pctDone = (allInH.filter((i) => i.status === "Done").length / total) * 100;
      const pctRev = (allInH.filter((i) => i.status === "In review").length / total) * 100;
      const pctProg = (allInH.filter((i) => i.status === "In progress").length / total) * 100;
      const pctReady = (allInH.filter((i) => i.status === "Ready").length / total) * 100;

      // Group items
      const groups = new Map();
      for (const item of visInH) {
        const key = state.overview.groupBy === "area" ? item.area : item.status;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item);
      }

      const groupKeys = Array.from(groups.keys()).sort((a, b) => {
        if (state.overview.groupBy === "status") {
          return STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b);
        }
        return a.localeCompare(b);
      });

      const bodyHtml =
        groupKeys.length === 0
          ? `<div class="empty-state">No ${h} items match the current filters.</div>`
          : groupKeys
              .map((gk) => {
                const list = groups.get(gk).sort((a, b) => {
                  const sDiff = STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status);
                  if (sDiff !== 0) return sDiff;
                  return b.transitiveUnlocks.length - a.transitiveUnlocks.length || a.number - b.number;
                });
                return `
                  <div class="area-group">
                    <div class="area-head">
                      <span>${esc(gk)}</span>
                      <span>${list.length}</span>
                    </div>
                    <div class="item-list">
                      ${list.map((i) => renderOverviewRow(i)).join("")}
                    </div>
                  </div>`;
              })
              .join("");

      const collapsed = state.overview.collapsed.has(h) ? "collapsed" : "";
      return `
        <div class="horizon-block ${collapsed}" data-h="${h}">
          <div class="horizon-head" data-h="${h}">
            <h2>${h}</h2>
            <span class="meta">${visInH.length} shown · ${allInH.length} total (${allInH.filter((i) => i.status === "Done").length} done, ${allInH.filter((i) => i.status === "In review").length} in review)</span>
            <div class="progress-bar" title="Done / In review / In progress / Ready">
              <span class="pb-done" style="width:${pctDone}%"></span>
              <span class="pb-review" style="width:${pctRev}%"></span>
              <span class="pb-progress" style="width:${pctProg}%"></span>
              <span class="pb-ready" style="width:${pctReady}%"></span>
            </div>
          </div>
          <div class="horizon-body">${bodyHtml}</div>
        </div>`;
    }).join("");

    $("#overviewContent").innerHTML = blocks;

    $$("#overviewContent .horizon-head").forEach((el) => {
      el.addEventListener("click", () => {
        const h = el.dataset.h;
        if (state.overview.collapsed.has(h)) state.overview.collapsed.delete(h);
        else state.overview.collapsed.add(h);
        el.parentElement.classList.toggle("collapsed");
      });
    });

    $$("#overviewContent .item-row").forEach((row) => {
      row.addEventListener("click", () => openDrawer(Number(row.dataset.num)));
    });
    $$("#overviewContent .mini-map-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToGraphNode(Number(btn.dataset.map));
      });
    });
  }

  function renderOverviewRow(item) {
    const chips = [];
    if (item.staleOnBoard) chips.push(`<span class="pill pill-stale">stale</span>`);
    const untrackedOv = (item.fileOverlaps || []).filter((o) => !o.linkedInGraph);
    if (untrackedOv.length > 0 && item.status !== "Done") {
      chips.push(`<span class="pill pill-warn" title="Shares renderer files with PRs not linked in Waits on">${untrackedOv.length} file overlap${untrackedOv.length > 1 ? "s" : ""}</span>`);
    }
    if (item.status !== "Done" && item.transitiveUnlocks.length > 0) {
      chips.push(`<span class="pill pill-accent">unblocks ${item.transitiveUnlocks.length}</span>`);
    }
    if (item.isBlocked) {
      chips.push(
        `<span class="pill pill-warn">waits on ${item.activeBlockers.map((n) => `#${n}`).join(", ")}</span>`
      );
    } else if (item.waitsOn?.raw && item.waitsOn.kind !== "blocked_by_issue" && item.status !== "Done") {
      chips.push(`<span class="pill">${esc(item.waitsOn.raw.slice(0, 44))}${item.waitsOn.raw.length > 44 ? "…" : ""}</span>`);
    }
    const prHtml = renderPrPills(item);
    const hasGraphEdge = item.directBlockers.length + item.directUnlocks.length > 0;
    const secondary = state.overview.groupBy === "status" ? `<span>${esc(item.area)}</span>` : "";

    return `
      <div class="item-row ${item.status === "Done" ? "is-done" : ""} ${SELECTED === item.number ? "selected" : ""}" data-num="${item.number}">
        <a class="num-link" href="${esc(item.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">#${item.number}</a>
        <div>${pillStatus(item.status)}</div>
        <div style="min-width:0">
          <div class="item-title" title="${esc(item.title)}">${esc(cleanCardTitle(item.title))}</div>
          ${secondary ? `<div class="item-sub">${secondary}</div>` : ""}
        </div>
        <div class="item-right">
          ${prHtml}
          ${chips.join("")}
          ${hasGraphEdge ? `<button class="mini-map-btn" type="button" data-map="${item.number}" title="Focus on dependency map">Map</button>` : ""}
        </div>
      </div>`;
  }

  // ---------------- VIEW 2: DEPENDENCY MAP ----------------
  function transitiveReduce(nodeIds, edges) {
    // Keep only edges (u, v) where v is NOT reachable from u via any other path of length >= 2.
    const adj = new Map();
    for (const id of nodeIds) adj.set(id, []);
    for (const e of edges) {
      if (adj.has(e.from) && adj.has(e.to)) adj.get(e.from).push(e.to);
    }

    function canReachWithoutDirect(start, target) {
      const seen = new Set();
      const stack = [];
      for (const nxt of adj.get(start) || []) {
        if (nxt !== target) stack.push(nxt);
      }
      while (stack.length) {
        const cur = stack.pop();
        if (cur === target) return true;
        if (seen.has(cur)) continue;
        seen.add(cur);
        for (const nxt of adj.get(cur) || []) stack.push(nxt);
      }
      return false;
    }

    return edges.filter((e) => !canReachWithoutDirect(e.from, e.to));
  }

  function getFilteredGraph() {
    const { scope, area, connectedOnly, hideDone, simplify } = state.graph;

    // Step 1: initial candidate items
    const baseSet = new Set();
    for (const item of DATA.items) {
      if (hideDone && item.status === "Done") continue;
      if (scope === "now") {
        if (item.roadmap !== "Now") continue;
      } else if (scope === "roadmap") {
        if (!HORIZONS.includes(item.roadmap)) continue;
      }
      if (area && item.area !== area) continue;
      baseSet.add(item.number);
    }

    // Step 2: include direct blockers of included items (e.g. external PRs or cross-area blockers) so arrows never dangle
    const visible = new Set(baseSet);
    for (const e of DATA.edges) {
      if (baseSet.has(e.to)) {
        const src = ITEMS.get(e.from);
        if (src && !(hideDone && src.status === "Done")) visible.add(e.from);
      }
      if (baseSet.has(e.from) && scope !== "now") {
        const dst = ITEMS.get(e.to);
        if (dst && !(hideDone && dst.status === "Done") && (scope === "all" || HORIZONS.includes(dst.roadmap))) {
          visible.add(e.to);
        }
      }
    }

    let edges = DATA.edges.filter((e) => visible.has(e.from) && visible.has(e.to));

    if (connectedOnly) {
      const deg = new Set();
      for (const e of edges) {
        deg.add(e.from);
        deg.add(e.to);
      }
      for (const id of Array.from(visible)) {
        if (!deg.has(id)) visible.delete(id);
      }
    }

    const rawEdgeCount = edges.length;
    if (simplify) {
      edges = transitiveReduce(visible, edges);
    }

    const nodes = Array.from(visible)
      .map((id) => ITEMS.get(id))
      .filter(Boolean);

    return { nodes, edges, rawEdgeCount };
  }

  const NODE_W = 252;
  const NODE_H = 74;

  async function computeLayout(nodes, edges, direction) {
    if (typeof window.ELK === "function") {
      try {
        const elk = new window.ELK();
        const graph = {
          id: "root",
          layoutOptions: {
            "elk.algorithm": "layered",
            "elk.direction": direction,
            "elk.spacing.nodeNode": "22",
            "elk.layered.spacing.nodeNodeBetweenLayers": direction === "RIGHT" ? "64" : "52",
            "elk.layered.spacing.edgeNodeBetweenLayers": "24",
            "elk.edgeRouting": "SPLINES",
            "elk.layered.nodePlacement.strategy": "NETWORK_SIMPLEX",
            "elk.layered.crossingMinimization.strategy": "LAYER_SWEEP",
            "elk.separateConnectedComponents": "true",
            "elk.spacing.componentComponent": "36",
          },
          children: nodes.map((n) => ({ id: String(n.number), width: NODE_W, height: NODE_H })),
          edges: edges.map((e, idx) => ({
            id: `e${idx}_${e.from}_${e.to}`,
            sources: [String(e.from)],
            targets: [String(e.to)],
          })),
        };
        const res = await elk.layout(graph);
        const pos = new Map();
        for (const ch of res.children || []) {
          pos.set(Number(ch.id), { x: ch.x || 0, y: ch.y || 0, w: ch.width || NODE_W, h: ch.height || NODE_H });
        }
        const routedEdges = (res.edges || []).map((re) => {
          const from = Number(re.sources[0]);
          const to = Number(re.targets[0]);
          const pts = [];
          for (const sec of re.sections || []) {
            if (sec.startPoint) pts.push(sec.startPoint);
            for (const bp of sec.bendPoints || []) pts.push(bp);
            if (sec.endPoint) pts.push(sec.endPoint);
          }
          return { from, to, points: pts };
        });
        return { pos, routedEdges, width: res.width || 1200, height: res.height || 800, engine: "ELK" };
      } catch (err) {
        console.warn("ELK layout failed, falling back to built-in layered layout", err);
      }
    }

    // Pure-JS fallback topological layered layout (works offline without CDN)
    const inDeg = new Map(nodes.map((n) => [n.number, 0]));
    const adj = new Map(nodes.map((n) => [n.number, []]));
    for (const e of edges) {
      if (adj.has(e.from) && inDeg.has(e.to)) {
        adj.get(e.from).push(e.to);
        inDeg.set(e.to, inDeg.get(e.to) + 1);
      }
    }
    const layer = new Map();
    const queue = nodes.filter((n) => inDeg.get(n.number) === 0).map((n) => n.number);
    for (const id of queue) layer.set(id, 0);
    while (queue.length) {
      const u = queue.shift();
      const lu = layer.get(u) || 0;
      for (const v of adj.get(u) || []) {
        layer.set(v, Math.max(layer.get(v) || 0, lu + 1));
        inDeg.set(v, inDeg.get(v) - 1);
        if (inDeg.get(v) === 0) queue.push(v);
      }
    }
    for (const n of nodes) if (!layer.has(n.number)) layer.set(n.number, 0);

    const cols = new Map();
    for (const n of nodes) {
      const l = layer.get(n.number);
      if (!cols.has(l)) cols.set(l, []);
      cols.get(l).push(n);
    }
    const pos = new Map();
    let maxW = 0;
    let maxH = 0;
    const gapX = direction === "RIGHT" ? 68 : 26;
    const gapY = direction === "RIGHT" ? 22 : 56;
    for (const [l, list] of Array.from(cols.entries()).sort((a, b) => a[0] - b[0])) {
      list.sort((a, b) => a.area.localeCompare(b.area) || a.number - b.number);
      list.forEach((n, idx) => {
        const x = direction === "RIGHT" ? l * (NODE_W + gapX) + 20 : idx * (NODE_W + gapX) + 20;
        const y = direction === "RIGHT" ? idx * (NODE_H + gapY) + 20 : l * (NODE_H + gapY) + 20;
        pos.set(n.number, { x, y, w: NODE_W, h: NODE_H });
        maxW = Math.max(maxW, x + NODE_W + 40);
        maxH = Math.max(maxH, y + NODE_H + 40);
      });
    }
    const routedEdges = edges.map((e) => {
      const a = pos.get(e.from);
      const b = pos.get(e.to);
      if (!a || !b) return { from: e.from, to: e.to, points: [] };
      const pts =
        direction === "RIGHT"
          ? [
              { x: a.x + a.w, y: a.y + a.h / 2 },
              { x: b.x, y: b.y + b.h / 2 },
            ]
          : [
              { x: a.x + a.w / 2, y: a.y + a.h },
              { x: b.x + b.w / 2, y: b.y },
            ];
      return { from: e.from, to: e.to, points: pts };
    });
    return { pos, routedEdges, width: maxW, height: maxH, engine: "Fallback" };
  }

  function edgePathD(points, direction) {
    if (!points || points.length < 2) return "";
    if (points.length === 2) {
      const [p0, p1] = points;
      if (direction === "RIGHT") {
        const mx = (p0.x + p1.x) / 2;
        return `M${p0.x},${p0.y} C${mx},${p0.y} ${mx},${p1.y} ${p1.x},${p1.y}`;
      }
      const my = (p0.y + p1.y) / 2;
      return `M${p0.x},${p0.y} C${p0.x},${my} ${p1.x},${my} ${p1.x},${p1.y}`;
    }
    // Smooth polyline via quadratic corners
    let d = `M${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length - 1; i++) {
      const pPrev = points[i - 1];
      const pCur = points[i];
      const pNext = points[i + 1];
      const r = 10;
      const d1 = Math.hypot(pCur.x - pPrev.x, pCur.y - pPrev.y);
      const d2 = Math.hypot(pNext.x - pCur.x, pNext.y - pCur.y);
      const k1 = Math.min(r, d1 / 2) / (d1 || 1);
      const k2 = Math.min(r, d2 / 2) / (d2 || 1);
      const ax = pCur.x - (pCur.x - pPrev.x) * k1;
      const ay = pCur.y - (pCur.y - pPrev.y) * k1;
      const bx = pCur.x + (pNext.x - pCur.x) * k2;
      const by = pCur.y + (pNext.y - pCur.y) * k2;
      d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${pCur.x.toFixed(1)},${pCur.y.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
    }
    const last = points[points.length - 1];
    d += ` L${last.x.toFixed(1)},${last.y.toFixed(1)}`;
    return d;
  }

  function wrapLines(text, maxChars, maxLines) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      const next = cur ? `${cur} ${w}` : w;
      if (next.length <= maxChars) {
        cur = next;
      } else {
        if (cur) lines.push(cur);
        cur = w;
        if (lines.length === maxLines - 1) break;
      }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    if (lines.length === maxLines) {
      const joined = lines.join(" ");
      if (joined.length < text.length) {
        lines[maxLines - 1] = lines[maxLines - 1].slice(0, Math.max(0, maxChars - 1)) + "…";
      }
    }
    return lines;
  }

  async function renderGraph() {
    const { nodes, edges, rawEdgeCount } = getFilteredGraph();
    const vp = $("#graphViewport");
    if (!nodes.length) {
      vp.innerHTML = "";
      $("#graphStatus").textContent = "No nodes match current filters (try unchecking Connected only or widening scope).";
      return;
    }

    $("#graphStatus").textContent = `Laying out ${nodes.length} nodes & ${edges.length} edges…`;
    const layout = await computeLayout(nodes, edges, state.graph.direction);
    state.graph.layoutNodes = layout.pos;
    state.graph.lastRenderedIds = new Set(nodes.map((n) => n.number));
    state.graph.lastEdges = edges;
    state.graph.lastSize = { w: layout.width, h: layout.height };

    const edgesSvg = layout.routedEdges
      .map((re) => {
        const d = edgePathD(re.points, state.graph.direction);
        return `<path class="g-edge" data-from="${re.from}" data-to="${re.to}" d="${d}" marker-end="url(#arrow-default)"></path>`;
      })
      .join("");

    const nodesSvg = nodes
      .map((item) => {
        const p = layout.pos.get(item.number);
        if (!p) return "";
        const stColor = STATUS_COLOR[item.status] || "var(--st-idea)";
        const hColor = HORIZON_COLOR[item.roadmap] || "var(--muted)";
        const titleLines = wrapLines(cleanCardTitle(item.title), 32, 2);
        const unb = item.status !== "Done" ? item.transitiveUnlocks.length : 0;
        const hLabel = item.roadmap === "Not on it" ? "BACKLOG" : item.roadmap.toUpperCase();
        const areaShort = item.area.length > 26 ? item.area.slice(0, 25) + "…" : item.area;
        const prTag =
          item.type === "PullRequest"
            ? item.ghState === "MERGED"
              ? "MERGED"
              : item.isDraft
              ? "DRAFT"
              : "READY PR"
            : item.linkedPrs?.length
            ? `PR #${item.linkedPrs[0].number}`
            : "";

        return `
          <g class="g-node ${!item.onBoard ? "is-ext" : ""}" data-num="${item.number}" transform="translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)})">
            <title>#${item.number} [${item.status} · ${item.roadmap}] ${esc(item.title)}${item.waitsOn?.raw ? "\nWaits on: " + esc(item.waitsOn.raw) : ""}</title>
            <rect class="card-bg" width="${p.w}" height="${p.h}"></rect>
            <rect x="0" y="0" width="5" height="${p.h}" rx="3" fill="${stColor}"></rect>
            <text class="n-num" x="14" y="18">#${item.number}</text>
            <rect class="n-badge-bg" x="62" y="7" width="${hLabel.length * 6.2 + 10}" height="15" fill="var(--sunk)" stroke="${hColor}" stroke-width="0.9"></rect>
            <text class="n-badge-txt" x="67" y="17.5" fill="${hColor}">${esc(hLabel)}</text>
            ${
              unb > 0
                ? `<rect class="n-badge-bg" x="${p.w - 78}" y="7" width="70" height="15" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="0.9"></rect>
                   <text class="n-badge-txt" x="${p.w - 73}" y="17.5" fill="var(--accent)">unblocks ${unb}</text>`
                : ""
            }
            <text class="n-title" x="14" y="36">${esc(titleLines[0] || "")}</text>
            ${titleLines[1] ? `<text class="n-title" x="14" y="50">${esc(titleLines[1])}</text>` : ""}
            <text class="n-meta" x="14" y="65">${esc(areaShort)}</text>
            ${prTag ? `<text class="n-meta" x="${p.w - 10}" y="65" text-anchor="end" fill="${stColor}">${esc(prTag)}</text>` : ""}
          </g>`;
      })
      .join("");

    vp.innerHTML = `<g class="edges-layer">${edgesSvg}</g><g class="nodes-layer">${nodesSvg}</g>`;

    $$("#graphViewport .g-node").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const num = Number(el.dataset.num);
        openDrawer(num);
      });
    });

    const simpNote = state.graph.simplify && rawEdgeCount > edges.length ? ` (${rawEdgeCount - edges.length} indirect arrows simplified)` : "";
    $("#graphStatus").textContent = `${nodes.length} nodes · ${edges.length} edges${simpNote} · click a node to trace chain`;

    fitGraph(layout.width, layout.height);
    if (SELECTED && state.graph.lastRenderedIds.has(SELECTED)) {
      applyGraphHighlight();
      panToNode(SELECTED);
    } else {
      applyGraphHighlight();
    }
  }

  function applyTransform() {
    const { x, y, k } = state.graph.transform;
    $("#graphViewport").setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${k.toFixed(3)})`);
  }

  function fitGraph(gw, gh) {
    const stage = $("#graphStage");
    const sw = stage.clientWidth || 1000;
    const sh = stage.clientHeight || 650;
    const pad = 48;
    const k = Math.min(1.15, Math.max(0.25, Math.min((sw - pad * 2) / (gw || 1), (sh - pad * 2) / (gh || 1))));
    const x = (sw - gw * k) / 2;
    const y = Math.max(pad, (sh - gh * k) / 2);
    state.graph.transform = { x, y, k };
    applyTransform();
  }

  function panToNode(num) {
    const p = state.graph.layoutNodes.get(num);
    if (!p) return;
    const stage = $("#graphStage");
    const sw = stage.clientWidth || 1000;
    const sh = stage.clientHeight || 650;
    const k = Math.max(state.graph.transform.k, 0.85);
    state.graph.transform = {
      k,
      x: sw / 2 - (p.x + p.w / 2) * k,
      y: sh / 2 - (p.y + p.h / 2) * k,
    };
    applyTransform();
  }

  function focusNodeOnGraph(num, center) {
    openDrawer(num);
    if (center) {
      if (!state.graph.lastRenderedIds.has(num)) {
        jumpToGraphNode(num);
      } else {
        panToNode(num);
      }
    }
  }

  function traceGraphChain(rootNum) {
    const up = new Set();
    const down = new Set();
    const edges = state.graph.lastEdges || [];
    const byTo = new Map();
    const byFrom = new Map();
    for (const e of edges) {
      if (!byTo.has(e.to)) byTo.set(e.to, []);
      byTo.get(e.to).push(e.from);
      if (!byFrom.has(e.from)) byFrom.set(e.from, []);
      byFrom.get(e.from).push(e.to);
    }
    const qUp = [rootNum];
    while (qUp.length) {
      const cur = qUp.pop();
      for (const prev of byTo.get(cur) || []) {
        if (!up.has(prev) && prev !== rootNum) {
          up.add(prev);
          qUp.push(prev);
        }
      }
    }
    const qDown = [rootNum];
    while (qDown.length) {
      const cur = qDown.pop();
      for (const nxt of byFrom.get(cur) || []) {
        if (!down.has(nxt) && nxt !== rootNum) {
          down.add(nxt);
          qDown.push(nxt);
        }
      }
    }
    return { up, down };
  }

  function applyGraphHighlight() {
    const q = state.graph.search.trim().toLowerCase();
    const nodesEls = $$("#graphViewport .g-node");
    const edgesEls = $$("#graphViewport .g-edge");

    if (SELECTED && state.graph.lastRenderedIds.has(SELECTED)) {
      const { up, down } = traceGraphChain(SELECTED);
      nodesEls.forEach((el) => {
        const n = Number(el.dataset.num);
        el.classList.remove("selected", "hl-up", "hl-down", "dim");
        if (n === SELECTED) el.classList.add("selected");
        else if (up.has(n)) el.classList.add("hl-up");
        else if (down.has(n)) el.classList.add("hl-down");
        else el.classList.add("dim");
      });
      edgesEls.forEach((el) => {
        const f = Number(el.dataset.from);
        const t = Number(el.dataset.to);
        el.classList.remove("hl-up", "hl-down", "dim");
        const isUp = up.has(f) && (t === SELECTED || up.has(t));
        const isDown = (f === SELECTED || down.has(f)) && down.has(t);
        if (isUp) {
          el.classList.add("hl-up");
          el.setAttribute("marker-end", "url(#arrow-up)");
        } else if (isDown) {
          el.classList.add("hl-down");
          el.setAttribute("marker-end", "url(#arrow-down)");
        } else {
          el.classList.add("dim");
          el.setAttribute("marker-end", "url(#arrow-default)");
        }
      });
      return;
    }

    // Search highlight if no node is selected
    const matches = new Set();
    if (q) {
      for (const id of state.graph.lastRenderedIds) {
        const it = ITEMS.get(id);
        const hay = `#${it.number} ${it.title} ${it.area}`.toLowerCase();
        if (hay.includes(q)) matches.add(id);
      }
    }

    nodesEls.forEach((el) => {
      const n = Number(el.dataset.num);
      el.classList.remove("selected", "hl-up", "hl-down", "dim");
      if (q && !matches.has(n)) el.classList.add("dim");
    });
    edgesEls.forEach((el) => {
      el.classList.remove("hl-up", "hl-down", "dim");
      el.setAttribute("marker-end", "url(#arrow-default)");
      if (q) el.classList.add("dim");
    });
  }

  function initGraphPanZoom() {
    const stage = $("#graphStage");
    let dragging = false;
    let startX = 0;
    let startY = 0;

    stage.addEventListener("mousedown", (e) => {
      if (e.target.closest(".g-node") || e.target.closest(".graph-hud")) return;
      dragging = true;
      stage.classList.add("panning");
      startX = e.clientX - state.graph.transform.x;
      startY = e.clientY - state.graph.transform.y;
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      state.graph.transform.x = e.clientX - startX;
      state.graph.transform.y = e.clientY - startY;
      applyTransform();
    });
    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("panning");
    });
    stage.addEventListener("click", (e) => {
      if (!e.target.closest(".g-node") && !e.target.closest(".graph-hud")) {
        closeDrawer();
      }
    });
    stage.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const rect = stage.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        const oldK = state.graph.transform.k;
        const newK = Math.min(2.2, Math.max(0.2, oldK * factor));
        state.graph.transform.x = mx - ((mx - state.graph.transform.x) / oldK) * newK;
        state.graph.transform.y = my - ((my - state.graph.transform.y) / oldK) * newK;
        state.graph.transform.k = newK;
        applyTransform();
      },
      { passive: false }
    );

    $("#zoomIn").addEventListener("click", () => {
      state.graph.transform.k = Math.min(2.2, state.graph.transform.k * 1.2);
      applyTransform();
    });
    $("#zoomOut").addEventListener("click", () => {
      state.graph.transform.k = Math.max(0.2, state.graph.transform.k * 0.83);
      applyTransform();
    });
    $("#zoomFit").addEventListener("click", () => fitGraph(state.graph.lastSize.w, state.graph.lastSize.h));
    $("#clearFocus").addEventListener("click", () => {
      state.graph.search = "";
      $("#grSearch").value = "";
      closeDrawer();
    });
  }

  // ---------------- VIEW 3: BOTTLENECKS & REVIEW ----------------
  function renderWaiting() {
    const bottlenecks = DATA.items
      .filter((i) => i.status !== "Done" && i.transitiveUnlocks.length > 0)
      .sort(
        (a, b) =>
          b.transitiveRoadmapUnlocks.length - a.transitiveRoadmapUnlocks.length ||
          b.transitiveUnlocks.length - a.transitiveUnlocks.length ||
          a.number - b.number
      );

    const inReview = DATA.items
      .filter((i) => i.onBoard && i.status === "In review")
      .sort(
        (a, b) =>
          b.transitiveUnlocks.length - a.transitiveUnlocks.length ||
          HORIZONS.indexOf(a.roadmap) - HORIZONS.indexOf(b.roadmap) ||
          a.number - b.number
      );

    const stale = DATA.items
      .filter((i) => i.onBoard && i.staleOnBoard)
      .sort((a, b) => a.number - b.number);

    const allOverlaps = DATA.fileOverlapPairs || [];
    const shownOverlaps = state.waiting.hideLinkedOverlaps
      ? allOverlaps.filter((o) => !o.linkedInGraph)
      : allOverlaps;

    $("#waitingContent").innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <h2>Top Bottlenecks (${bottlenecks.length})</h2>
          <p>Open items ranked by how many downstream roadmap &amp; backlog cards they unblock</p>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:76px">#</th>
              <th style="width:108px">Status</th>
              <th style="width:86px">Horizon</th>
              <th style="width:125px">Impact</th>
              <th>Title</th>
              <th style="width:140px">Action</th>
            </tr>
          </thead>
          <tbody>
            ${bottlenecks
              .map(
                (i) => `
              <tr data-num="${i.number}">
                <td><a class="num-link" href="${esc(i.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">#${i.number}</a></td>
                <td>${pillStatus(i.status)}</td>
                <td><span class="pill" style="color:${HORIZON_COLOR[i.roadmap]}">${esc(i.roadmap)}</span></td>
                <td><span class="pill pill-accent">${i.transitiveUnlocks.length} total (${i.transitiveRoadmapUnlocks.length} rm)</span></td>
                <td class="td-title">
                  <span class="t-main">${esc(cleanCardTitle(i.title))}</span>
                  ${i.waitsOn?.raw ? `<span class="t-note">Waits on: ${esc(i.waitsOn.raw)}</span>` : ""}
                </td>
                <td>
                  <button class="mini-map-btn" type="button" data-map="${i.number}">Trace on map</button>
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>PR File Overlaps — Merge-Conflict Radar (${shownOverlaps.length} / ${allOverlaps.length})</h2>
          <label class="check" style="margin-left:auto"><input id="wtHideLinkedOv" type="checkbox" ${state.waiting.hideLinkedOverlaps ? "checked" : ""}> Hide already-stacked PRs</label>
        </div>
        ${
          shownOverlaps.length === 0
            ? `<div class="empty-state">No untracked renderer file overlaps between open PRs.</div>`
            : `<table class="data-table">
                <thead>
                  <tr>
                    <th style="width:230px">PR / Card A</th>
                    <th style="width:230px">PR / Card B</th>
                    <th style="width:110px">Relation</th>
                    <th>Shared renderer / shader files</th>
                  </tr>
                </thead>
                <tbody>
                  ${shownOverlaps
                    .slice(0, 40)
                    .map(
                      (o) => `
                    <tr data-num="${o.aUntriaged ? (o.bUntriaged ? "" : o.b) : o.a}">
                      <td>
                        <a class="num-link" href="${esc(o.aUrl)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">#${o.a} ↗</a>
                        <span class="pill ${o.aUntriaged ? "pill-stale" : ""}">${esc(o.aUntriaged ? "untriaged" : o.aStatus)}</span>
                        <div class="t-note" style="margin-top:3px">${esc(cleanCardTitle(o.aTitle).slice(0, 48))}</div>
                      </td>
                      <td>
                        <a class="num-link" href="${esc(o.bUrl)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">#${o.b} ↗</a>
                        <span class="pill ${o.bUntriaged ? "pill-stale" : ""}">${esc(o.bUntriaged ? "untriaged" : o.bStatus)}</span>
                        <div class="t-note" style="margin-top:3px">${esc(cleanCardTitle(o.bTitle).slice(0, 48))}</div>
                      </td>
                      <td><span class="pill ${o.linkedInGraph ? "" : "pill-warn"}">${o.linkedInGraph ? "stacked" : "untracked"}</span></td>
                      <td style="font:400 11.5px/1.45 var(--mono); color:var(--muted)">
                        <strong>${o.sharedFiles.length}</strong>: ${esc(o.sharedFiles.slice(0, 5).join(", "))}${o.sharedFiles.length > 5 ? ` (+${o.sharedFiles.length - 5} more)` : ""}
                      </td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>`
        }
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>In Review / Waiting on the Maintainer (${inReview.length})</h2>
          <p>Live open items in Review, ordered by downstream unblock impact</p>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:76px">#</th>
              <th style="width:86px">Horizon</th>
              <th style="width:105px">Unblocks</th>
              <th>Title &amp; Notes</th>
              <th style="width:170px">Area</th>
              <th style="width:130px">PRs</th>
            </tr>
          </thead>
          <tbody>
            ${inReview
              .map(
                (i) => `
              <tr data-num="${i.number}">
                <td><a class="num-link" href="${esc(i.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">#${i.number}</a></td>
                <td><span class="pill" style="color:${HORIZON_COLOR[i.roadmap]}">${esc(i.roadmap)}</span></td>
                <td>${i.transitiveUnlocks.length ? `<span class="pill pill-accent">${i.transitiveUnlocks.length}</span>` : `<span style="color:var(--muted)">—</span>`}</td>
                <td class="td-title">
                  <span class="t-main">${esc(cleanCardTitle(i.title))}</span>
                  ${i.waitsOn?.raw ? `<span class="t-note">${esc(i.waitsOn.raw)}</span>` : ""}
                </td>
                <td>${esc(i.area)}</td>
                <td>${renderPrPills(i) || `<span style="color:var(--muted)">—</span>`}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>Stale on Board (${stale.length})</h2>
          <p>Already CLOSED or MERGED on GitHub, but still sitting in open columns on projects/2</p>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:76px">#</th>
              <th style="width:100px">GitHub</th>
              <th style="width:115px">Board Column</th>
              <th style="width:90px">Horizon</th>
              <th>Title</th>
            </tr>
          </thead>
          <tbody>
            ${stale
              .map(
                (i) => `
              <tr data-num="${i.number}">
                <td><a class="num-link" href="${esc(i.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">#${i.number}</a></td>
                <td><span class="pill st-Done">${esc(i.ghState)}</span></td>
                <td><span class="pill pill-stale">${esc(i.boardStatus)}</span></td>
                <td><span class="pill" style="color:${HORIZON_COLOR[i.roadmap]}">${esc(i.roadmap)}</span></td>
                <td class="td-title"><span class="t-main">${esc(i.title)}</span></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    $$("#waitingContent tr[data-num]").forEach((tr) =>
      tr.addEventListener("click", () => {
        const n = Number(tr.dataset.num);
        if (n && ITEMS.has(n)) openDrawer(n);
      })
    );
    $$("#waitingContent .mini-map-btn").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToGraphNode(Number(btn.dataset.map));
      })
    );
    const hideOvChk = $("#wtHideLinkedOv");
    if (hideOvChk) {
      hideOvChk.addEventListener("change", (e) => {
        state.waiting.hideLinkedOverlaps = e.target.checked;
        renderWaiting();
      });
    }
  }

  // ---------------- VIEW 4: NEEDS TRIAGE ----------------
  function renderTriage() {
    const all = DATA.needsTriage || [];
    const { type, area, search, highOnly } = state.triage;
    const q = search.trim().toLowerCase();

    const filtered = all.filter((t) => {
      if (type === "PullRequest" && t.type !== "PullRequest") return false;
      if (type === "Issue" && t.type !== "Issue") return false;
      if (type === "overlap" && !(t.fileOverlaps && t.fileOverlaps.length)) return false;
      if (area && t.suggestedArea !== area) return false;
      if (highOnly && t.confidence !== "high") return false;
      if (q) {
        const hay = `#${t.number} ${t.title} ${t.suggestedArea} ${t.author} ${(t.matchedKeywords || []).join(" ")} ${(t.changedFiles || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      $("#triageContent").innerHTML = `<div class="empty-state">No untriaged graphics issues or PRs match the current filters.</div>`;
      return;
    }

    $("#triageContent").innerHTML = `<div class="triage-grid">${filtered
      .map((t) => {
        const isPr = t.type === "PullRequest";
        const kindPill = isPr
          ? `<span class="pill pill-pr ${t.isDraft ? "draft" : ""}">${t.isDraft ? "Draft PR" : "Ready PR"}</span>`
          : `<span class="pill">Issue</span>`;
        const hasOv = (t.fileOverlaps || []).length > 0;
        const addCmd = `gh project item-add ${DATA.project.number} --owner ${DATA.project.owner} --url ${t.url}`;

        const signals = [
          ...(t.matchedFiles || []).slice(0, 4).map((f) => `<span class="pill">${esc(f.split("/").pop())}</span>`),
          ...(t.matchedKeywords || []).slice(0, 4).map((k) => `<span class="pill">kw: ${esc(k)}</span>`),
        ].join("");

        const overlapHtml = hasOv
          ? `<div class="overlap-box">
              <div class="ov-head">⚠ Renderer File Overlaps (${t.fileOverlaps.length} active PR${t.fileOverlaps.length > 1 ? "s" : ""})</div>
              ${t.fileOverlaps
                .slice(0, 5)
                .map(
                  (ov) => `
                <div style="display:flex; align-items:baseline; gap:8px; flex-wrap:wrap;">
                  ${
                    !ov.untriaged && ITEMS.has(ov.number)
                      ? `<button class="mini-map-btn" type="button" data-inspect="${ov.number}">#${ov.number}</button>`
                      : `<a class="num-link" href="${esc(ov.url)}" target="_blank" rel="noopener">#${ov.number} ↗</a>`
                  }
                  <span class="pill ${ov.untriaged ? "pill-stale" : ""}">${esc(ov.untriaged ? "untriaged" : ov.status)}</span>
                  <span>${esc(cleanCardTitle(ov.title).slice(0, 56))}</span>
                  <span style="font:400 11px/1 var(--mono); color:var(--muted)">(${ov.sharedFiles.length}: ${esc(ov.sharedFiles.slice(0, 3).map((p) => p.split("/").pop()).join(", "))}${ov.sharedFiles.length > 3 ? "…" : ""})</span>
                </div>`
                )
                .join("")}
            </div>`
          : "";

        const activeAreaHtml = (t.activeAreaItems || []).length
          ? `<div class="area-active-box">
              <div class="aa-head">Active work already in "${esc(t.suggestedArea)}" (${t.activeAreaItems.length})</div>
              <div class="chip-row">
                ${t.activeAreaItems
                  .slice(0, 6)
                  .map(
                    (a) => `
                  <button class="bn-chip" type="button" data-inspect="${a.number}" title="${esc(a.title)}">
                    <span class="dot" style="background:${STATUS_COLOR[a.status]}"></span>
                    <span class="num">#${a.number}</span>
                    <span>${esc(cleanCardTitle(a.title).slice(0, 32))}${cleanCardTitle(a.title).length > 32 ? "…" : ""}</span>
                    ${a.unblocks ? `<span class="unb">unblocks ${a.unblocks}</span>` : ""}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>`
          : "";

        return `
          <article class="triage-card ${hasOv ? "has-overlap" : ""} ${isPr ? "is-pr" : ""}">
            <div class="triage-top">
              <a class="num-link" href="${esc(t.url)}" target="_blank" rel="noopener">#${t.number} ↗</a>
              ${kindPill}
              <span class="pill pill-accent">${esc(t.suggestedArea)}</span>
              <span class="pill">${esc(t.confidence)} match</span>
              <span class="triage-title">${esc(t.title)}</span>
              <button class="copy-btn" type="button" data-copy="${esc(addCmd)}" title="Copy gh command to add this to projects/2">Copy add cmd</button>
            </div>
            <div class="triage-meta">
              ${t.author ? `<span class="sync-pill">by @${esc(t.author)}</span>` : ""}
              ${t.updatedAt ? `<span class="sync-pill">updated ${relTime(t.updatedAt)}</span>` : ""}
              ${signals}
            </div>
            ${overlapHtml}
            ${activeAreaHtml}
          </article>`;
      })
      .join("")}</div>`;

    $$("#triageContent [data-inspect]").forEach((btn) =>
      btn.addEventListener("click", () => openDrawer(Number(btn.dataset.inspect)))
    );
    $$("#triageContent .copy-btn").forEach((btn) =>
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          const orig = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = orig), 1400);
        } catch {
          prompt("Copy command:", btn.dataset.copy);
        }
      })
    );
  }

  // ---------------- VIEW 4: ALL ITEMS / BACKLOG ----------------
  function renderBacklog() {
    const { horizon, area, status, search, hideDone, staleOnly, readyUnblocked } = state.backlog;
    const q = search.trim().toLowerCase();

    const rows = DATA.items
      .filter((i) => i.onBoard)
      .filter((i) => {
        if (hideDone && !staleOnly && i.status === "Done") return false;
        if (staleOnly && !i.staleOnBoard) return false;
        if (readyUnblocked && !(i.status === "Ready" && !i.isBlocked)) return false;
        if (horizon && i.roadmap !== horizon) return false;
        if (area && i.area !== area) return false;
        if (status && i.status !== status) return false;
        if (q) {
          const hay = `#${i.number} ${i.title} ${i.area} ${i.roadmap} ${i.waitsOn?.raw || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const hOrder = ["Now", "Next", "Later", "Not on it"];
        const hd = hOrder.indexOf(a.roadmap) - hOrder.indexOf(b.roadmap);
        if (hd !== 0) return hd;
        const sd = STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status);
        if (sd !== 0) return sd;
        return a.number - b.number;
      });

    if (!rows.length) {
      $("#backlogBody").innerHTML = `<tr><td colspan="6" class="empty-state">No items match the current filters.</td></tr>`;
      return;
    }

    $("#backlogBody").innerHTML = rows
      .map(
        (i) => `
      <tr data-num="${i.number}">
        <td><a class="num-link" href="${esc(i.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">#${i.number}</a></td>
        <td><span class="pill" style="color:${HORIZON_COLOR[i.roadmap]}">${esc(i.roadmap)}</span></td>
        <td>
          ${pillStatus(i.status)}
          ${i.staleOnBoard ? `<div style="margin-top:3px"><span class="pill pill-stale">was ${esc(i.boardStatus)}</span></div>` : ""}
        </td>
        <td class="td-title">
          <span class="t-main">${esc(cleanCardTitle(i.title))}</span>
          ${i.waitsOn?.raw ? `<span class="t-note">Waits on: ${esc(i.waitsOn.raw)}</span>` : ""}
        </td>
        <td>${esc(i.area)}</td>
        <td>
          <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
            ${renderPrPills(i)}
            ${i.directBlockers.length + i.directUnlocks.length > 0 ? `<button class="mini-map-btn" type="button" data-map="${i.number}">Map</button>` : ""}
          </div>
        </td>
      </tr>`
      )
      .join("");

    $$("#backlogBody tr[data-num]").forEach((tr) =>
      tr.addEventListener("click", () => openDrawer(Number(tr.dataset.num)))
    );
    $$("#backlogBody .mini-map-btn").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToGraphNode(Number(btn.dataset.map));
      })
    );
  }

  // ---------------- Wiring ----------------
  function populateAreaSelects(areas) {
    const opts = `<option value="">All areas</option>` + areas.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join("");
    $("#ovArea").innerHTML = opts;
    $("#grArea").innerHTML = opts;
    $("#trArea").innerHTML = opts;
    $("#blArea").innerHTML = opts;
  }

  function wireControls() {
    $$(".tab").forEach((t) => t.addEventListener("click", () => switchView(t.dataset.view)));
    $("#drawerClose").addEventListener("click", closeDrawer);

    // Overview controls
    $$("#ovGroupSeg button").forEach((b) =>
      b.addEventListener("click", () => {
        state.overview.groupBy = b.dataset.group;
        $$("#ovGroupSeg button").forEach((x) => x.classList.toggle("active", x === b));
        renderOverview();
      })
    );
    $("#ovArea").addEventListener("change", (e) => {
      state.overview.area = e.target.value;
      renderOverview();
    });
    $("#ovStatus").addEventListener("change", (e) => {
      state.overview.status = e.target.value;
      renderOverview();
    });
    $("#ovSearch").addEventListener("input", (e) => {
      state.overview.search = e.target.value;
      renderOverview();
    });
    $("#ovHideDone").addEventListener("change", (e) => {
      state.overview.hideDone = e.target.checked;
      renderOverview();
    });
    $("#ovOnlyUnblocked").addEventListener("change", (e) => {
      state.overview.onlyUnblocked = e.target.checked;
      if (e.target.checked) {
        state.overview.onlyBlocked = false;
        $("#ovOnlyBlocked").checked = false;
      }
      renderOverview();
    });
    $("#ovOnlyBlocked").addEventListener("change", (e) => {
      state.overview.onlyBlocked = e.target.checked;
      if (e.target.checked) {
        state.overview.onlyUnblocked = false;
        $("#ovOnlyUnblocked").checked = false;
      }
      renderOverview();
    });

    // Graph controls
    $$("#grScopeSeg button").forEach((b) =>
      b.addEventListener("click", () => {
        state.graph.scope = b.dataset.scope;
        syncGraphToolbar();
        renderGraph();
      })
    );
    $$("#grDirSeg button").forEach((b) =>
      b.addEventListener("click", () => {
        state.graph.direction = b.dataset.dir;
        syncGraphToolbar();
        renderGraph();
      })
    );
    $("#grArea").addEventListener("change", (e) => {
      state.graph.area = e.target.value;
      renderGraph();
    });
    $("#grConnected").addEventListener("change", (e) => {
      state.graph.connectedOnly = e.target.checked;
      renderGraph();
    });
    $("#grHideDone").addEventListener("change", (e) => {
      state.graph.hideDone = e.target.checked;
      renderGraph();
    });
    $("#grSimplify").addEventListener("change", (e) => {
      state.graph.simplify = e.target.checked;
      renderGraph();
    });
    $("#grSearch").addEventListener("input", (e) => {
      state.graph.search = e.target.value;
      const m = state.graph.search.trim().match(/^#?(\d+)$/);
      if (m) {
        const num = Number(m[1]);
        if (state.graph.lastRenderedIds.has(num)) {
          openDrawer(num);
          panToNode(num);
          return;
        }
      }
      applyGraphHighlight();
    });

    // Triage controls
    $$("#trTypeSeg button").forEach((b) =>
      b.addEventListener("click", () => {
        state.triage.type = b.dataset.type;
        $$("#trTypeSeg button").forEach((x) => x.classList.toggle("active", x === b));
        renderTriage();
      })
    );
    $("#trArea").addEventListener("change", (e) => {
      state.triage.area = e.target.value;
      renderTriage();
    });
    $("#trSearch").addEventListener("input", (e) => {
      state.triage.search = e.target.value;
      renderTriage();
    });
    $("#trHighOnly").addEventListener("change", (e) => {
      state.triage.highOnly = e.target.checked;
      renderTriage();
    });

    // Backlog controls
    $("#blHorizon").addEventListener("change", (e) => {
      state.backlog.horizon = e.target.value;
      renderBacklog();
    });
    $("#blArea").addEventListener("change", (e) => {
      state.backlog.area = e.target.value;
      renderBacklog();
    });
    $("#blStatus").addEventListener("change", (e) => {
      state.backlog.status = e.target.value;
      renderBacklog();
    });
    $("#blSearch").addEventListener("input", (e) => {
      state.backlog.search = e.target.value;
      renderBacklog();
    });
    $("#blHideDone").addEventListener("change", (e) => {
      state.backlog.hideDone = e.target.checked;
      renderBacklog();
    });
    $("#blStaleOnly").addEventListener("change", (e) => {
      state.backlog.staleOnly = e.target.checked;
      renderBacklog();
    });
    $("#blReadyUnblocked").addEventListener("change", (e) => {
      state.backlog.readyUnblocked = e.target.checked;
      renderBacklog();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  async function boot() {
    initTheme();
    wireControls();
    initGraphPanZoom();

    try {
      DATA = await loadData();
    } catch (err) {
      $("#overviewContent").innerHTML = `<div class="empty-state">${esc(err.message)}</div>`;
      $("#syncPill").textContent = "No data";
      return;
    }

    ITEMS = new Map(DATA.items.map((i) => [i.number, i]));
    populateAreaSelects(DATA.summary.areas || []);

    $("#syncPill").textContent = `Synced ${relTime(DATA.fetchedAt)}`;
    $("#syncPill").title = `Data fetched at ${DATA.fetchedAt} from ${DATA.project.url}`;
    $("#boardLink").href = DATA.project.url;

    $("#cntOverview").textContent = DATA.summary.totalRoadmap;
    $("#cntGraph").textContent = DATA.summary.totalEdges;
    $("#cntWaiting").textContent = DATA.items.filter((i) => i.onBoard && i.status === "In review").length;
    $("#cntTriage").textContent = DATA.summary.needsTriageCount || 0;
    $("#cntBacklog").textContent = DATA.summary.totalOnBoard;

    renderOverview();
  }

  boot();
})();
