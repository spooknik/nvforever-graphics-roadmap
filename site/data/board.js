window.__NVF_BOARD_DATA__ = {
  "fetchedAt": "2026-12-17T17:16:02Z",
  "project": {
    "title": "NVForever graphics",
    "url": "https://github.com/users/LootJunkieAzza/projects/2",
    "description": "Graphics work on NVForever: what is free, what is taken and what it waits on",
    "updatedAt": "2026-12-17T17:14:17Z",
    "owner": "LootJunkieAzza",
    "number": 2,
    "repo": "LootJunkieAzza/NVForever"
  },
  "summary": {
    "totalOnBoard": 176,
    "totalRoadmap": 66,
    "totalBacklog": 110,
    "externalLinked": 6,
    "totalEdges": 50,
    "staleOnBoard": 19,
    "needsTriageCount": 39,
    "fileOverlapCount": 100,
    "byRoadmap": {
      "Now": 31,
      "Next": 25,
      "Later": 10,
      "Not on it": 110
    },
    "roadmapByStatus": {
      "In review": 7,
      "In progress": 18,
      "Ready": 13,
      "Idea": 19,
      "Done": 9
    },
    "areas": [
      "Bounce light and ray tracing",
      "Colour, HDR and post",
      "Effects and particles",
      "Fog, air and volumetric light",
      "Lighting",
      "Materials and characters",
      "Performance and memory",
      "Photo mode and tools",
      "Plan",
      "Reflections and environment light",
      "Settings and presets",
      "Shadows",
      "Sky, clouds and weather",
      "Terrain",
      "Upscaling and anti-aliasing",
      "Water"
    ]
  },
  "items": [
    {
      "number": 1401,
      "type": "Issue",
      "title": "Tumbleweeds stay still: blow them around with the weather's wind (observe the original first)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/1401",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-12-12T09:23:04Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Effects and particles",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 1434,
      "type": "Issue",
      "title": "Culling: occlusion planes and multibounds (XOCP, XMBO) are not used",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/1434",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "parity",
          "color": "5319e7"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:23:06Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 1503,
      "type": "Issue",
      "title": "[Post-1.0] Enhanced graphics: anisotropic hair highlights and skin subsurface scattering (clean-room, from published papers)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/1503",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-09T01:16:36Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "#6151; after 1.0",
        "blocker_refs": [
          6151
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        6151
      ],
      "activeBlockers": [
        6151
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 1787,
      "type": "Issue",
      "title": "[Differs] Water body colour: fog by view-ray length makes small pools the deep colour (Ultra-Luxe fountain darker, Goodsprings Source trough bluer)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/1787",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-12-12T09:23:11Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Water",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2248,
      "type": "Issue",
      "title": "[Bug] Changing the quality preset from the main menu hitches for a long time and seems to load Doc Mitchell's house behind the menu",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2248",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:16:49Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2350,
      "type": "Issue",
      "title": "[Bug?] L'il Devil's crown stays black at every hair colour: its UVs sample black diffuse texels, where the _hl texture has strands",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2350",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-12T09:23:25Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A check in the original game",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2414,
      "type": "Issue",
      "title": "[Feature] Upscaler: a simple bilinear choice for low-end GPUs (render at a lower resolution, no motion vectors), off by default",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2414",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T16:38:54Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#7849 merged 13 December and passed on macOS: check whether it can close",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [
          7849
        ],
        "impl_refs": [],
        "prose_only": false,
        "kind": "verify_close",
        "resolvedRefs": {
          "7849": {
            "number": 7849,
            "title": "Upscaler: a Bilinear choice for low-end GPUs",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/7849",
            "state": "MERGED",
            "isDraft": false
          }
        }
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2595,
      "type": "Issue",
      "title": "[Bug] Water flickers and radiation modifier edits do not reach the rendered screen",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2595",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-09T01:17:15Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Water",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2734,
      "type": "Issue",
      "title": "[Feature] Enhanced look: rocks and cliffs soften into the ground by depth composition (follow-up to #2661), off by default",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2734",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-09T01:17:22Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "#7344",
        "blocker_refs": [
          7344
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        7344
      ],
      "activeBlockers": [
        7344
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 2754,
      "type": "Issue",
      "title": "Reports: a 2 GB GPU (GT 1030) runs out of VRAM with the default settings and the game stops",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2754",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "crash",
          "color": "b60205"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-16T09:33:03Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2915,
      "type": "Issue",
      "title": "Sky and fog brighter than the display range are clipped before the grade: Point Lookout's white-out, Anchorage and The Pitt come out dark",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2915",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-11-17T19:29:07Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "Frames of one place at several hours, original against ours",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2916,
      "type": "Issue",
      "title": "Sky comparison leftovers: The Pitt's bridge, the nuked Divide, ground level, sunrise, glare, dusk frame, cloud offset",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2916",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-12-12T09:23:35Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 2990,
      "type": "Issue",
      "title": "Water does not visibly react to the player or actors moving through it",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/2990",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-11-28T02:25:50Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Water",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3009,
      "type": "Issue",
      "title": "[Feature] Ray-traced global illumination: what Bevy's Solari needs, and a route that fits the present lighting",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3009",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "question",
          "color": "d876e3"
        }
      ],
      "updatedAt": "2026-12-07T20:48:19Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Plan",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3032,
      "type": "Issue",
      "title": "[Feature] Enhanced look: one volumetric medium for clouds, light in the air and wind-blown dust, off by default",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3032",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-16T09:33:20Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Plan",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3035,
      "type": "Issue",
      "title": "[Bug] TTW Germantown: hanging ceiling light drawn without its cover (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3035",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-05T19:12:27Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3037,
      "type": "Issue",
      "title": "[Differs] TTW: damaged-surface decals float off walls and floors instead of lying flush (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3037",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-11-28T01:29:15Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3055,
      "type": "Issue",
      "title": "[Bug] The lit Strip seen from Goodsprings appears and goes at once at the StripImposter region's border",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3055",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-12-09T01:17:37Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3673,
      "type": "Issue",
      "title": "[Bug] Placed smoke ignores its reference's scale: the Point Lookout steamboat (TTW) is hidden in its own smoke",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3673",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-13T02:44:58Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Effects and particles",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3776,
      "type": "Issue",
      "title": "Blood and bullet holes on the world go after 10 s; the original keeps them until there are more than uMaxDecals (#3318)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3776",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-12-13T14:26:35Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Effects and particles",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "Running the two decal smoke scenarios with the game",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3780,
      "type": "Issue",
      "title": "[Feature] Texture size setting: load textures without their largest mip levels (the original's iTexMipMapSkip), and step down by itself when graphics memory runs short",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3780",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T08:49:31Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "#6472",
        "blocker_refs": [
          6472
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        6472
      ],
      "activeBlockers": [
        6472
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 3827,
      "type": "Issue",
      "title": "[Feature] Enhanced graphics: an opt-in physical lighting mode (physical PBR, SSGI, AO denoise, foliage and grass shadows, window light rays)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3827",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "mfangless",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-11-25T12:43:48Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Plan",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 3973,
      "type": "Issue",
      "title": "Light glow on a 32-bit HDR target (Rg11b10Ufloat) on bandwidth-bound GPUs: 1.1-1.5 ms less at 1080p on a Steam Deck",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/3973",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "alecpizz",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:18:07Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4193,
      "type": "PullRequest",
      "title": "Grass shadows row: nearby grass casts the sun's shadow, plants a fuller one",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/4193",
      "ghState": "CLOSED",
      "isDraft": true,
      "reviewDecision": null,
      "author": "mfangless",
      "labels": [],
      "updatedAt": "2026-12-17T08:27:54Z",
      "boardStatus": "In progress",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Shadows",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        6468
      ],
      "transitiveUnlocks": [
        6468
      ],
      "transitiveRoadmapUnlocks": [
        6468
      ],
      "isBlocked": false
    },
    {
      "number": 4690,
      "type": "Issue",
      "title": "[Feature] Editable tonemapping presets with live in-game tuning and sharing",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4690",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-09T01:18:24Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4698,
      "type": "Issue",
      "title": "[Feature] Enhanced look: window light beams in the air indoors, in place of the flat ray shapes (off by default)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4698",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-15T14:22:29Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "Beams cut to their window openings; #4916 is parked until then",
        "blocker_refs": [],
        "reverse_parked_refs": [
          4916
        ],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        4916,
        6470
      ],
      "transitiveUnlocks": [
        6470,
        8588,
        8596
      ],
      "transitiveRoadmapUnlocks": [
        6470
      ],
      "isBlocked": false
    },
    {
      "number": 4720,
      "type": "Issue",
      "title": "[Feature] vendor/bevy_light, bevy_pbr, bevy_render: ortho pre-reject in directional shadow culling and held-cascade extract/sort skip",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4720",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:18:31Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 4768,
          "title": "perf(bevy): squared radius and ortho X/Y pre-reject in shadow culling",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/4768",
          "state": "CLOSED",
          "isDraft": true,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4727,
      "type": "Issue",
      "title": "Volumetric clouds: the deck sits about 290 m above wherever the game was loaded",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4727",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "mfangless",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-15T14:22:30Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4775,
      "type": "PullRequest",
      "title": "Rendering experiments: water, sun shadows, grass LOD and materials",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/4775",
      "ghState": "CLOSED",
      "isDraft": true,
      "reviewDecision": null,
      "author": "Ndemd",
      "labels": [],
      "updatedAt": "2026-12-17T08:27:52Z",
      "boardStatus": "Idea",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Plan",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4818,
      "type": "Issue",
      "title": "First-person hands and held weapon look flat next to the original: weaker highlights and shading in daylight (contrast ~20-40 % lower, detail the same)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4818",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-11-27T16:31:24Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4889,
      "type": "Issue",
      "title": "Graphics: Brightness (gamma) and Exposure rows; HDR rows for paper white, highlights, light sources and highlight colour",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4889",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "HazelHS",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-11-28T00:18:36Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4905,
      "type": "Issue",
      "title": "[Feature] Reduce per-frame ECS change-detection and volumetric cloud tracing overhead in nvforever",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4905",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:18:40Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4916,
      "type": "PullRequest",
      "title": "Render interior window beams on High",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/4916",
      "ghState": "CLOSED",
      "isDraft": true,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-17T08:27:50Z",
      "boardStatus": "Idea",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Fog, air and volumetric light",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "Beams cut to their window openings (#4698)",
        "blocker_refs": [
          4698
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        4698
      ],
      "activeBlockers": [
        4698
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 4918,
      "type": "Issue",
      "title": "[Bug] High GPU use and ~1.9 GB RAM at the main menu (sun shadow cascades allocated behind the menu); 20 ms frames in Doc Mitchell's house on an RX 6700 XT (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4918",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "performance",
          "color": "30469a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-03T23:24:00Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A measurement on an AMD card",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4931,
      "type": "Issue",
      "title": "[Feature] nvforever, vendor/bevy_light: ReflectionCamera DepthPrepass and simplified mirror shading, plus MinimapCamera/Camera2d shadow-cascade isolation",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4931",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:18:52Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Reflections and environment light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4932,
      "type": "Issue",
      "title": "[Feature] nvforever, nvf-assets: GPU fragment and volumetric pass optimizations (terrain parallax cache, EON BRDF hoist, SSAO/air depth reuse, cloud lightvol throttle)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4932",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:18:54Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 4933,
      "type": "Issue",
      "title": "[Feature] nvforever, nvf-assets: async physical_ibl and burst cell_grass offloading, paced terrain/shadow streaming, and zero-move pipeline prewarm",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/4933",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:19:46Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5015,
      "type": "Issue",
      "title": "[Feature] Support opt-in Apex Neural Rendering (ANR) frame generation via DLSS-style user download",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5015",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-14T08:04:05Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5017,
      "type": "Issue",
      "title": "[Feature] Switch Android performance presets to SGSR 2 and add 33% Ultra Performance render scale",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5017",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-11-30T00:34:07Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5026,
      "type": "PullRequest",
      "title": "feat(android): switch performance presets to SGSR 2 and add 33% Ultra Performance scale",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/5026",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [],
      "updatedAt": "2026-12-15T16:56:49Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/upscaler.rs",
        "docs/android.md",
        "docs/design/android-performance.md",
        "docs/design/settings-page.md",
        "docs/design/settings-tweaks-layout.md",
        "docs/settings-reference-android.md",
        "docs/settings-reference.md",
        "engine/nvforever/src/mobile_performance.rs",
        "engine/nvforever/src/mobile_performance_policy.rs",
        "lang/de.toml",
        "lang/es.toml",
        "lang/fr.toml",
        "lang/it.toml",
        "lang/ko.toml",
        "lang/ru.toml",
        "lang/zh.toml",
        "tools/smoke/scenarios/23000-android-sgsr2-presets.toml"
      ],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5050,
      "type": "Issue",
      "title": "[Feature] Lossless VRAM & texture storage: BC5 normals, shared GPU samplers, cold DDS retirement, Depth16 shadow cubes",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5050",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:19:03Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5052,
      "type": "Issue",
      "title": "[Feature] Idle offscreen render-target eviction, sample-zero ResolvedSceneDepth reuse, and froxel depth clipping",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5052",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:19:08Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5053,
      "type": "Issue",
      "title": "[Feature] Sealed read-only bind-group tracking in vendored wgpu-core and render wave coalescing",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5053",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:19:10Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5101,
      "type": "PullRequest",
      "title": "perf(android,bevy_render): discard terminal 3D depth and MSAA color writebacks on Android",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/5101",
      "ghState": "MERGED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [],
      "updatedAt": "2026-12-16T17:21:35Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5123,
      "type": "Issue",
      "title": "[Feature] Capacity-aware dynamic VRAM retention and pressure-driven cache eviction",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5123",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T17:30:59Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5180,
      "type": "Issue",
      "title": "[Feature] perf(render): demand-drive ScreenSpaceTransmission when water, refraction, or add_display shapes are visible",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5180",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:19:13Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 5243,
          "title": "Gate screen-space transmission on visible materials",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/5243",
          "state": "CLOSED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5197,
      "type": "Issue",
      "title": "[Feature] Graphics presets: one model for look, quality tiers, display performance and a first start by hardware, so Low runs faster than High",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5197",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-10T22:04:16Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Plan",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5227,
      "type": "Issue",
      "title": "[Feature] perf(shadows): shrink unused point-light and spotlight shadow arrays after 10s hysteresis",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5227",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-09T01:19:15Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5229,
      "type": "Issue",
      "title": "[Feature] Settings sweep: measure what each graphics row costs on the machine it runs on",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5229",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:24:12Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        6474,
        6476
      ],
      "transitiveUnlocks": [
        6474,
        6476
      ],
      "transitiveRoadmapUnlocks": [
        6474,
        6476
      ],
      "isBlocked": false
    },
    {
      "number": 5246,
      "type": "Issue",
      "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T00:05:16Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 7734,
          "title": "Interiors: the sun casts no shadow maps (#5246)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/7734",
          "state": "OPEN",
          "isDraft": false,
          "reviewDecision": null,
          "changedFiles": [
            "engine/nvforever/src/graphics.rs",
            "engine/nvforever/src/sky.rs"
          ]
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/graphics.rs",
        "engine/nvforever/src/sky.rs"
      ],
      "fileOverlaps": [
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/graphics.rs",
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 6582,
          "title": "[Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6582",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/graphics.rs"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5373,
      "type": "Issue",
      "title": "Physical lighting: macro_sky_visibility (roofs, overhangs) always returns 1, its screen cap is 0.12 px",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5373",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-04T01:11:43Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "#5649",
        "blocker_refs": [
          5649
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        5649
      ],
      "activeBlockers": [
        5649
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 5380,
      "type": "Issue",
      "title": "[Feature] Reuse shadow views for held lights",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5380",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T17:31:08Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5439,
      "type": "Issue",
      "title": "[Crash] GPU out of memory 3-10 s after a worldspace travel on 6-8 GB cards (RTX 4050 Laptop with TTW, RTX 3070 Ti), 0.9.0; the game stops",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5439",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "crash",
          "color": "b60205"
        },
        {
          "name": "performance",
          "color": "30469a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-15T22:51:04Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5450,
      "type": "Issue",
      "title": "[Bug] Citadel courtyard (TTW): three NPCs glow, looks tied to a graphics option",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5450",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-14T18:48:09Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A log with the new message from #8141",
        "blocker_refs": [
          8141
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8141
      ],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5451,
      "type": "Issue",
      "title": "[Bug] DLSS Frame Generation no longer does anything (RTX 5070, Windows): regression",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5451",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:24:37Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The player's log",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5475,
      "type": "Issue",
      "title": "[Feature] Optional fix for z-fighting between flat pieces the data places at the same height without a decal flag (Arlington Library sidewalk, FO3/TTW)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5475",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-04T10:37:13Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5483,
      "type": "Issue",
      "title": "[Feature] Climate Control NVSE weather compatibility",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5483",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "nvse",
          "color": "5319E7"
        }
      ],
      "updatedAt": "2026-12-10T13:58:09Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "Two checks in the original game",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5492,
      "type": "Issue",
      "title": "[Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5492",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-14T21:35:06Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#8079",
        "blocker_refs": [
          8079
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8079
      ],
      "activeBlockers": [
        8079
      ],
      "directUnlocks": [
        8596
      ],
      "transitiveUnlocks": [
        8596
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 5513,
      "type": "Issue",
      "title": "[Bug] DLSS Frame Generation generates no frames with HDR output on (fp16 scRGB back buffer); the HDR10 fix pushed to #3348 after its merge never landed",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5513",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-03T10:34:18Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5521,
      "type": "Issue",
      "title": "[Feature] Graphics tab: most-used rows first, fine-tuning and experimental rows under an Advanced heading that starts closed",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5521",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-15T14:22:32Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "Held since 9 December for the menu redesign (#5534 is parked)",
        "blocker_refs": [],
        "reverse_parked_refs": [
          5534
        ],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 5534,
          "title": "Graphics tab: most-used rows first, the rest under an Advanced heading that starts closed",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/5534",
          "state": "CLOSED",
          "isDraft": true,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5599,
      "type": "Issue",
      "title": "[Performance] Reuse Metal shader libraries and reduce duplicate terrain normal storage",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5599",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "niklasarnitz",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-16T12:45:50Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 5602,
          "title": "Reuse Metal shader libraries and retire duplicate terrain normals",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/5602",
          "state": "CLOSED",
          "isDraft": true,
          "reviewDecision": null
        },
        {
          "number": 8402,
          "title": "Reuse Metal shader libraries and retire terrain normals after GPU upload",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8402",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5649,
      "type": "PullRequest",
      "title": "Physical lighting: the macro sky visibility caps its reach in pixels, not by the bare share",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/5649",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [],
      "updatedAt": "2026-12-15T05:33:57Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "The maintainer's look check",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "maintainer_check",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/ssao.rs",
        "engine/nvforever/src/ssao.wesl",
        "docs/design/graphics-enhanced.md"
      ],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        5373
      ],
      "transitiveUnlocks": [
        5373
      ],
      "transitiveRoadmapUnlocks": [
        5373
      ],
      "isBlocked": false
    },
    {
      "number": 5682,
      "type": "Issue",
      "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "parity",
          "color": "5319e7"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-15T23:03:03Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Terrain",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "#8279; can close once that merges",
        "blocker_refs": [
          8279
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8279
      ],
      "activeBlockers": [
        8279
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 5806,
      "type": "Issue",
      "title": "[Feature] Graphics tab: a Look row (Vanilla / Enhanced / Custom) that picks --graphics in game, beside the vanilla-only Quality presets",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5806",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-13T17:31:47Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 5814,
          "title": "Graphics tab: a Look preset row (Vanilla / Enhanced / Custom), the in-game --graphics (#5806)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/5814",
          "state": "CLOSED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5831,
      "type": "Issue",
      "title": "[Feature] In-game visual preset editor, built on bevy_egui (first use of the planned dev-tool toolkit in the engine)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5831",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-07T22:28:12Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Photo mode and tools",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        7524
      ],
      "transitiveUnlocks": [
        7524
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5841,
      "type": "Issue",
      "title": "[Bug] TTW Riverboat Landing: the smoke pillar's puffs are enormous (testsmokepillermesh01.nif, grow-fade from 0.08?) (player report, 0.9.0)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5841",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "parity",
          "color": "5319e7"
        },
        {
          "name": "in progress",
          "color": "c2e0c6"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-13T03:48:02Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Effects and particles",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 7791,
          "title": "Placed references size their particles by their scale (TTW Riverboat Landing smoke)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/7791",
          "state": "OPEN",
          "isDraft": false,
          "reviewDecision": null,
          "changedFiles": [
            "docs/handoff/observer-checks.md",
            "docs/spec-notes/particles.md",
            "engine/nvforever/src/particles.rs",
            "tools/smoke/scenarios/23000-ttw-riverboat-landing-smoke.toml",
            "tools/smoke/smoke/runner.py",
            "tools/smoke/smoke/scenarios.py",
            "tools/smoke/tests/test_game_env.py"
          ]
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/particles.rs",
        "docs/handoff/observer-checks.md",
        "docs/spec-notes/particles.md",
        "tools/smoke/scenarios/23000-ttw-riverboat-landing-smoke.toml",
        "tools/smoke/smoke/runner.py",
        "tools/smoke/smoke/scenarios.py",
        "tools/smoke/tests/test_game_env.py"
      ],
      "fileOverlaps": [
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/particles.rs"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5864,
      "type": "Issue",
      "title": "[Feature] Enable two-phase GPU occlusion culling on ReflectionCamera with oblique-exact OBB depth",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5864",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T17:31:51Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Reflections and environment light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5868,
      "type": "Issue",
      "title": "[Feature] Compute analytical mip-LOD and early-out sub-quarter-pixel shifts in parallax mapping",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5868",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T17:31:54Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5872,
      "type": "Issue",
      "title": "[Feature] Consolidate bindless material slabs to 16384 with slab-major BatchSetKey sort and POD material fast path",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5872",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:24:58Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5875,
      "type": "Issue",
      "title": "[Feature] Compact NifSurfaceIndices slab with partial uploads, O(1) SetMaterial, and prepass ShaderDef pruning",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5875",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:25:00Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5876,
      "type": "Issue",
      "title": "[Feature] Coalesce per-system render CommandEncoders into coarse phase encoders and discard Desktop MSAA color writebacks",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5876",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:25:02Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5881,
      "type": "Issue",
      "title": "[Feature] Optimize SSAO with fused 3-mip depth compute, 0-ULP dead-tap skip, and skeleton-shared extract_skins",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5881",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:19:50Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5882,
      "type": "Issue",
      "title": "[Feature] Add cooperative LDS Hi-Z in nvf_medium_trace, single-pass SharedQuadGrid terrain, and zero-fire GrassBurn skip",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5882",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:25:11Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5883,
      "type": "Issue",
      "title": "[Feature] Specialize NIF_MAY_DISCARD for opaque Early-Z, gate zero-share terrain blend fetches, and skip dummy ArmsShade light",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5883",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:25:14Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5884,
      "type": "Issue",
      "title": "[Feature] Add conservative CameraRenderScissor, water AABB frustum clip, and mirror cloud prepass occlusion for ReflectionCamera",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5884",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:25:16Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Reflections and environment light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5886,
      "type": "Issue",
      "title": "[Feature] Share @group(4) BoundTerrainSurface, coalesce arrival bakes, and make mesh_terrain_blend O(delta) and solid_cores O(wearers)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5886",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T09:25:18Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Terrain",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5887,
      "type": "Issue",
      "title": "[Feature] Cache DistantWater::surface, stack-allocate polygon_ndc_bounds, and use VisualRootCache in texture_swap",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5887",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:19:52Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Water",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 5962,
      "type": "Issue",
      "title": "[Feature] Add Bend Studio wave-parallel screen-space shadows for the outdoor sun",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/5962",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "mrfury97",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-16T09:33:30Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "The issue saying what done looks like",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "needs_spec",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 5963,
          "title": "Add Bend Studio wave-parallel screen-space shadows for the outdoor sun (#5962)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/5963",
          "state": "CLOSED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        6468
      ],
      "transitiveUnlocks": [
        6468
      ],
      "transitiveRoadmapUnlocks": [
        6468
      ],
      "isBlocked": false
    },
    {
      "number": 6016,
      "type": "Issue",
      "title": "[Feature] A shared base for live in-game tools (pause, free camera, hidden interface, one panel look), taken out of Photo Mode; the preset editor as its second user",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6016",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-08T11:27:12Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Photo mode and tools",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6024,
      "type": "Issue",
      "title": "[Feature] presets for game settings in the launcher",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6024",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "Nate700",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-05T10:01:34Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6035,
      "type": "Issue",
      "title": "[Feature] Reflections on authored materials: an optional cube captured from the scene around the camera, off by default",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6035",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-05T16:38:27Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Reflections and environment light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6054,
      "type": "Issue",
      "title": "[Bug] Dead Money's East Town weather in the Mojave (mod climate): red sky, ground black at 9 AM (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6054",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-11T08:08:17Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A check in the original game",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6151,
      "type": "Issue",
      "title": "[Feature] A thin surface buffer (albedo, normal, roughness) from the forward pass for SSGI, reflections and denoisers, instead of switching to deferred",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6151",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T13:49:16Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        1503
      ],
      "transitiveUnlocks": [
        1503
      ],
      "transitiveRoadmapUnlocks": [
        1503
      ],
      "isBlocked": false
    },
    {
      "number": 6182,
      "type": "Issue",
      "title": "[Feature] Photo Mode: camera paths that can be saved and replayed, for repeatable shots and side-by-side comparisons",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6182",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-13T17:33:12Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Photo mode and tools",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6214,
      "type": "Issue",
      "title": "[Plan] Graphics roadmap: settle the renderer's shared resources, then land the open work in dependency order",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6214",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-09T12:58:59Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Plan",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6248,
      "type": "Issue",
      "title": "[Bug] TTW Moriarty's Saloon: lamp light beams drawn as solid red cones, with white rectangles around NPCs inside them (Linux/RADV, FSR Native AA, 0.9.2) (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6248",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-14T15:36:25Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A check of the beams in the game",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6256,
      "type": "Issue",
      "title": "[Bug] HDR output on Linux: the peak calibration picture is all white and paper white does not match the screen (surface colour space not checked, scRGB 80-nit rule) (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6256",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "in progress",
          "color": "c2e0c6"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-12T19:14:28Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A test on a real Linux HDR screen",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6467,
      "type": "Issue",
      "title": "[Feature] One environment light: one module owns each view's cube (sky light, authored reflections, the scene cube), then room projection and fills off the main thread",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6467",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T07:21:15Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Reflections and environment light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "Slice 1 is #8377; the scene cube under Physical follows it",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [
          8377
        ],
        "prose_only": false,
        "kind": "has_fix_pr",
        "resolvedRefs": {
          "8377": {
            "number": 8377,
            "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
            "state": "OPEN",
            "isDraft": false
          }
        }
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6468,
      "type": "Issue",
      "title": "[Feature] One screen-space sun contact term and one grass-shadow row, both through the sun-visibility combiner",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6468",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-09T11:17:25Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "#5962 and #4193",
        "blocker_refs": [
          5962,
          4193
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        4193,
        5962
      ],
      "activeBlockers": [
        5962
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 6469,
      "type": "Issue",
      "title": "[Feature] One medium for the air: one description per frame of fog, haze and dust, read by the per-pixel fog, the froxel grid, the clouds and the sky (#3032 stage 5)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6469",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T12:07:30Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#8396 first, then #8397",
        "blocker_refs": [
          8396,
          8397
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8396,
        8397
      ],
      "activeBlockers": [
        8396,
        8397
      ],
      "directUnlocks": [
        6470,
        8588,
        8596
      ],
      "transitiveUnlocks": [
        6470,
        8588,
        8596
      ],
      "transitiveRoadmapUnlocks": [
        6470
      ],
      "isBlocked": true
    },
    {
      "number": 6470,
      "type": "Issue",
      "title": "[Feature] Room volumes: interior beams cut to their window openings, then one pass for beams, placed fog and lamp glow (off by default)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6470",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-07T14:24:23Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "#4698 and #6469",
        "blocker_refs": [
          4698,
          6469
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        4698,
        6469
      ],
      "activeBlockers": [
        4698,
        6469
      ],
      "directUnlocks": [
        8588,
        8596
      ],
      "transitiveUnlocks": [
        8588,
        8596
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 6472,
      "type": "Issue",
      "title": "[Feature] Memory under budget: opt-in effects step down after the caches, each row states its memory (measurement first)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6472",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-07T14:24:20Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        3780
      ],
      "transitiveUnlocks": [
        3780
      ],
      "transitiveRoadmapUnlocks": [
        3780
      ],
      "isBlocked": false
    },
    {
      "number": 6474,
      "type": "Issue",
      "title": "[Feature] Presets step 3: a Performance choice on the Display tab that sets anti-aliasing, the upscaler and the render scale together (SMAA, SGSR 2, render scale) (#5197)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6474",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-07T14:24:18Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#5229",
        "blocker_refs": [
          5229
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        5229
      ],
      "activeBlockers": [
        5229
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 6475,
      "type": "Issue",
      "title": "[Feature] Presets step 4: a first start chosen by the hardware: Steam Deck, small graphics memory and integrated GPUs (#5197, #2754)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6475",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T18:26:37Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6476,
      "type": "Issue",
      "title": "[Feature] Presets step 5: a benchmark gate that runs the quality tiers in one run and reports any tier not faster than the one above it (#5197)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6476",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-07T14:24:16Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#5229",
        "blocker_refs": [
          5229
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        5229
      ],
      "activeBlockers": [
        5229
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 6479,
      "type": "Issue",
      "title": "[Plan] Physical lighting: when the row counts as finished (bugs, look limits, material values, cost, pictures, how a player turns it on)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6479",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-07T14:24:12Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Plan",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6503,
      "type": "Issue",
      "title": "perf(render): early-out zero-contribution lights and skip unused specular/Burley/ambient-spec in display-value lighting",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6503",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:19:54Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6504,
      "type": "Issue",
      "title": "perf(terrain): walk plain folded terrain layers back-to-front to skip fully covered texture fetches",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6504",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:19:56Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Terrain",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6578,
      "type": "Issue",
      "title": "[Feature] nvforever: add IMAD DoF blur scaling, film-grain, and thermal/nightvision shader effects",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6578",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-13T17:33:01Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 6591,
          "title": "nvforever: add IMAD DoF blur scaling, film-grain, and thermal/nightvision shader effects",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/6591",
          "state": "CLOSED",
          "isDraft": true,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6582,
      "type": "Issue",
      "title": "[Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6582",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "pokeheadroom",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-13T02:25:48Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 6464,
          "title": "FSR frame gen while using DLSS",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/6464",
          "state": "CLOSED",
          "isDraft": false,
          "reviewDecision": null
        },
        {
          "number": 7513,
          "title": "Allow FSR 3.1 frame generation while using DLSS",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/7513",
          "state": "OPEN",
          "isDraft": false,
          "reviewDecision": null,
          "changedFiles": [
            "docs/design/dlss-upscaling.md",
            "docs/design/frame-generation.md",
            "docs/dlss.md",
            "docs/settings-reference.md",
            "docs/status.md",
            "engine/nvforever/src/dlss/mod.rs",
            "engine/nvforever/src/frame_gen.rs",
            "engine/nvforever/src/graphics.rs",
            "engine/nvforever/src/main.rs",
            "engine/nvforever/src/settings.rs",
            "lang/de.toml",
            "lang/es.toml",
            "lang/fr.toml",
            "lang/it.toml",
            "lang/ko.toml",
            "lang/pt-br.toml",
            "lang/ru.toml",
            "lang/zh.toml",
            "tools/smoke/scenarios/17890-frame-generation-needs-fsr.toml",
            "tools/smoke/scenarios/17950-dlss-frame-generation.toml"
          ]
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/frame_gen.rs",
        "engine/nvforever/src/graphics.rs",
        "docs/design/dlss-upscaling.md",
        "docs/design/frame-generation.md",
        "docs/dlss.md",
        "docs/settings-reference.md",
        "docs/status.md",
        "engine/nvforever/src/dlss/mod.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/settings.rs",
        "lang/de.toml",
        "lang/es.toml",
        "lang/fr.toml",
        "lang/it.toml",
        "lang/ko.toml",
        "lang/pt-br.toml",
        "lang/ru.toml",
        "lang/zh.toml",
        "tools/smoke/scenarios/17890-frame-generation-needs-fsr.toml",
        "tools/smoke/scenarios/17950-dlss-frame-generation.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/graphics.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/graphics.rs"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6597,
      "type": "Issue",
      "title": "[Bug] Lamp shadows: a frozen copy of the player's shadow (arms out) stays on the wall after entering the Atomic Wrangler (player report, 0.9.2)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6597",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "in progress",
          "color": "c2e0c6"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-09T21:01:11Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "#7101 merged 11 December: needs a check in the game",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [
          7101
        ],
        "impl_refs": [],
        "prose_only": false,
        "kind": "verify_close",
        "resolvedRefs": {
          "7101": {
            "number": 7101,
            "title": "Lamp shadows: keep moving casters without bounds out of the static cache",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/7101",
            "state": "MERGED",
            "isDraft": false
          }
        }
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6640,
      "type": "Issue",
      "title": "[Feature] Photo Mode: add in-game Gallery tab with thumbnail grid, clipboard copy, and confirmed delete",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6640",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-07T20:50:39Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Photo mode and tools",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6667,
      "type": "Issue",
      "title": "[Bug] HDR output on Linux: an X11 window offers no HDR surface, and the message blames Windows HDR (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6667",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-15T22:32:39Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A test on a real Linux HDR screen",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6691,
      "type": "Issue",
      "title": "[Bug] Linux/RADV (RX 7900 XTX), 8x multisampling: clothing and a column look partly see-through indoors (Boone's shirt shows faceted patches) (player report, 0.9.2)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6691",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-10T02:04:13Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6787,
      "type": "Issue",
      "title": "[Feature] Dynamic mip-level texture streaming by distance/screen coverage to reduce VRAM usage",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6787",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-12T08:49:34Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6874,
      "type": "Issue",
      "title": "[Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6874",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-13T16:37:14Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#7861",
        "blocker_refs": [
          7861
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        7861
      ],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 6957,
      "type": "Issue",
      "title": "[Bug] Player's hair draws as a dark blotchy camouflage-like pattern in daylight (player report, 0.9.2; earlier seen on the desert ranger combat armor)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/6957",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-13T23:10:47Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A capture that shows it, or the hairstyle and time of day",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7042,
      "type": "Issue",
      "title": "[Bug] Physical lighting: shadows turn teal/blue outdoors in The Pitt at dawn (TTW, player report, 0.9.1)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7042",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-09T17:07:25Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7082,
      "type": "Issue",
      "title": "[Feature] Ray-traced bounce light: settle the look (contrast curve, the combined local look, lights split among lamps) after the stack lands",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7082",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-14T13:32:08Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "#8069 (only the integrated GPU frame time is left)",
        "blocker_refs": [
          8069
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8069
      ],
      "activeBlockers": [
        8069
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 7083,
      "type": "Issue",
      "title": "[Feature] Near dust: wind-blown dust close to the camera as a depth-sliced pass of its own, off by default (#3032)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7083",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T16:44:31Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7096,
      "type": "Issue",
      "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "EsVeeM",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "crash",
          "color": "b60205"
        }
      ],
      "updatedAt": "2026-12-10T12:39:34Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 7209,
          "title": "macOS/Metal: make the sky material bindless (Physical lighting within 16 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/7209",
          "state": "OPEN",
          "isDraft": false,
          "reviewDecision": null,
          "changedFiles": [
            "engine/nvf-shader-tests/tests/sky.rs",
            "engine/nvf-shader-tests/tests/support/mod.rs",
            "engine/nvforever/src/atmo_luts.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/sky.wesl",
            "engine/nvforever/src/sun_visibility.rs",
            "engine/vendor/README.md"
          ]
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [
        "engine/nvf-shader-tests/tests/sky.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/sky.wesl",
        "engine/nvf-shader-tests/tests/support/mod.rs",
        "engine/nvforever/src/atmo_luts.rs",
        "engine/nvforever/src/sun_visibility.rs",
        "engine/vendor/README.md"
      ],
      "fileOverlaps": [
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/nvf-shader-tests/tests/support/mod.rs",
            "engine/nvforever/src/atmo_luts.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/nvf-shader-tests/tests/support/mod.rs",
            "engine/nvforever/src/atmo_luts.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/sky.wesl"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7298,
      "type": "Issue",
      "title": "[Crash] 2x multisampling: the memory-budget shed steps 4x -> 2x, and 2x is a sample count wgpu does not guarantee, so creating the view's colour and depth targets fails validation and the game stops",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7298",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "magicbluesmoke",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "crash",
          "color": "b60205"
        }
      ],
      "updatedAt": "2026-12-15T04:32:17Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "#8193 merged 15 December: check whether it can close",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [
          8193
        ],
        "impl_refs": [],
        "prose_only": false,
        "kind": "verify_close",
        "resolvedRefs": {
          "8193": {
            "number": 8193,
            "title": "nvforever: gate multisampling 2x and 8x on the adapter's sample counts",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/8193",
            "state": "MERGED",
            "isDraft": false
          }
        }
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7344,
      "type": "Issue",
      "title": "[Feature] Terrain parallax shadows: self-shadow under Display lighting too, a strength row, and fixes to its look",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7344",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-11T08:07:44Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Terrain",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        2734
      ],
      "transitiveUnlocks": [
        2734
      ],
      "transitiveRoadmapUnlocks": [
        2734
      ],
      "isBlocked": false
    },
    {
      "number": 7357,
      "type": "Issue",
      "title": "[Differs] Legion recruit armour's upper body looks shiny front and back (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7357",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "parity",
          "color": "5319e7"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-13T02:45:05Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "A check in the original game",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": true,
        "kind": "prose_note",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7450,
      "type": "Issue",
      "title": "[Bug] Photo mode: placed lights have no marker (want a cone for spots, a sphere for points)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7450",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "buckallobill",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-12T08:48:15Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Photo mode and tools",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7524,
      "type": "Issue",
      "title": "[Feature] Visual presets, stage 4: split-toning, per-period overrides, point-light scaling, IMGS tint strength, and sky/Physical consistency",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7524",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-12T14:14:55Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "#5831",
        "blocker_refs": [
          5831
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        5831
      ],
      "activeBlockers": [
        5831
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 7647,
      "type": "Issue",
      "title": "[Feature] Outdoor bounce light: opaque and alpha-tested glowing signs are not light sources (Freeside at night shows no change with the rows on)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7647",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-12T19:14:44Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7667,
      "type": "Issue",
      "title": "Visual Preset Editor: Save on a built-in preset explains why and offers Duplicate instead of being greyed out",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7667",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "in progress",
          "color": "c2e0c6"
        }
      ],
      "updatedAt": "2026-12-12T19:14:40Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Photo mode and tools",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7798,
      "type": "Issue",
      "title": "[Feature] Enhanced look at High and Very High: turn on Physical lighting and Volumetric clouds (measurement first)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7798",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-13T10:42:41Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Settings and presets",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 7861,
      "type": "PullRequest",
      "title": "Clouds: variety from cloud to cloud and day to day, a high layer, and a rain and overcast deck",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/7861",
      "ghState": "MERGED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-17T17:04:31Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        6874,
        8079,
        8151,
        8203,
        8396,
        8587,
        8589,
        8595
      ],
      "transitiveUnlocks": [
        5492,
        6469,
        6470,
        6874,
        8079,
        8396,
        8397,
        8587,
        8588,
        8589,
        8595,
        8596
      ],
      "transitiveRoadmapUnlocks": [
        5492,
        6469,
        6470,
        6874,
        8079,
        8396,
        8397
      ],
      "isBlocked": false
    },
    {
      "number": 7877,
      "type": "Issue",
      "title": "[Crash] GPU out of memory on travel also hits 8-16 GB cards with big mod lists, and an 8 GB card on vanilla (0.9.2, follow-up to #5439)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/7877",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "crash",
          "color": "b60205"
        },
        {
          "name": "performance",
          "color": "30469a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-15T22:51:05Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "#8276",
        "blocker_refs": [
          8276
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8276
      ],
      "activeBlockers": [
        8276
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8006,
      "type": "PullRequest",
      "title": "feat(frame-gen): opt-in ANR (FG-V.B20) Vulkan loader and hardened installer (#5015)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8006",
      "ghState": "CLOSED",
      "isDraft": true,
      "reviewDecision": null,
      "author": "jojokengly",
      "labels": [],
      "updatedAt": "2026-12-16T17:59:55Z",
      "boardStatus": "In progress",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8013,
      "type": "Issue",
      "title": "macOS: full screen below the display's size draws the upscaler, post and HUD at the display's full size",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8013",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "asyasocute",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-14T08:03:17Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Upscaling and anti-aliasing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8061,
      "type": "Issue",
      "title": "[Feature] Code mods: let a mod steer the volumetric clouds (kind, amount, parameters), so #6874's choosing can live in a mod",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8061",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T14:21:15Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8065,
      "type": "Issue",
      "title": "[Feature] Ray-traced bounce light: things in the data that should light their surroundings and do not (an inventory, and the first two slices)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8065",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-14T13:08:26Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8069,
      "type": "Issue",
      "title": "[Crash] Bounce light: graphics device lost about 20 s into a room on a Radeon 780M (driver 26.11.2), with #7985 in the build",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8069",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "crash",
          "color": "b60205"
        }
      ],
      "updatedAt": "2026-12-14T14:11:22Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        7082
      ],
      "transitiveUnlocks": [
        7082
      ],
      "transitiveRoadmapUnlocks": [
        7082
      ],
      "isBlocked": false
    },
    {
      "number": 8079,
      "type": "PullRequest",
      "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-17T17:04:29Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#7861",
        "blocker_refs": [
          7861
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "docs/spec-notes/current-weather-percent.md",
        "docs/spec-notes/quality-presets.md",
        "docs/spec-notes/world.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/dev_aids.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/settings.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs",
        "tools/smoke/scenarios/23020-cloud-height-steps.toml",
        "tools/smoke/scenarios/23020-weather-fade-volumetric-clouds-stretched.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8620,
          "title": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8266,
          "title": "[Feature] Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
          "status": "Idea",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": true,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": true,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        }
      ],
      "directBlockers": [
        7861
      ],
      "activeBlockers": [],
      "directUnlocks": [
        5492,
        8396,
        8589,
        8595
      ],
      "transitiveUnlocks": [
        5492,
        6469,
        6470,
        8396,
        8397,
        8588,
        8589,
        8595,
        8596
      ],
      "transitiveRoadmapUnlocks": [
        5492,
        6469,
        6470,
        8396,
        8397
      ],
      "isBlocked": false
    },
    {
      "number": 8151,
      "type": "PullRequest",
      "title": "Cloud height row: raise the volumetric clouds drawn under Physical lighting (Default, High, Higher, Highest)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8151",
      "ghState": "MERGED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-17T17:10:44Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#7861",
        "blocker_refs": [
          7861
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        7861
      ],
      "activeBlockers": [],
      "directUnlocks": [
        8589,
        8595
      ],
      "transitiveUnlocks": [
        8589,
        8595
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8161,
      "type": "Issue",
      "title": "[Bug] Yellow caution-stripe road markings look like they float over the kerb near Camp McCarran's terminal (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8161",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-14T21:38:48Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8168,
      "type": "Issue",
      "title": "[Bug] Big MT: a hard-edged teal band drawn around a sidewalk drain grate (vent light shaft drawn solid) (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8168",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-14T22:05:17Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8201,
      "type": "Issue",
      "title": "[Feature] Terrain shadows: far land and placed rocks and buildings cast across the vista (a far sun height map), off by default",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8201",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-15T22:32:43Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "#8226",
        "blocker_refs": [
          8226
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8226
      ],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8203,
      "type": "PullRequest",
      "title": "Clouds: cut heavy-overcast and transition GPU/CPU cost on #7861",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8203",
      "ghState": "MERGED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-17T17:07:38Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#7861",
        "blocker_refs": [
          7861
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        7861
      ],
      "activeBlockers": [],
      "directUnlocks": [
        8396,
        8589,
        8595
      ],
      "transitiveUnlocks": [
        6469,
        6470,
        8396,
        8397,
        8588,
        8589,
        8595,
        8596
      ],
      "transitiveRoadmapUnlocks": [
        6469,
        6470,
        8396,
        8397
      ],
      "isBlocked": false
    },
    {
      "number": 8209,
      "type": "Issue",
      "title": "[Feature] Volumetric clouds: the high layer's pattern shifts when its drift wraps (after about 17 h of play)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8209",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-15T14:22:17Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8212,
      "type": "Issue",
      "title": "[Bug] Vault 34: a flat untextured lavender shape stands over the radioactive goo puddle (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8212",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-15T07:22:29Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8221,
      "type": "Issue",
      "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-15T14:22:33Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "state": "OPEN",
          "isDraft": false,
          "reviewDecision": null,
          "changedFiles": [
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "docs/spec-notes/current-weather-percent.md",
            "docs/spec-notes/quality-presets.md",
            "docs/spec-notes/world.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/dev_aids.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/main.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/settings.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "engine/nvforever/src/wind_dust.rs",
            "tools/smoke/scenarios/23020-cloud-height-steps.toml",
            "tools/smoke/scenarios/23020-weather-fade-volumetric-clouds-stretched.toml",
            "tools/smoke/scenarios/23060-cloud-ground-carved.toml",
            "tools/smoke/scenarios/23070-cloud-ground-carved-frozen.toml"
          ]
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "docs/spec-notes/current-weather-percent.md",
        "docs/spec-notes/quality-presets.md",
        "docs/spec-notes/world.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/dev_aids.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/settings.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs",
        "tools/smoke/scenarios/23020-cloud-height-steps.toml",
        "tools/smoke/scenarios/23020-weather-fade-volumetric-clouds-stretched.toml",
        "tools/smoke/scenarios/23060-cloud-ground-carved.toml",
        "tools/smoke/scenarios/23070-cloud-ground-carved-frozen.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8620,
          "title": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8266,
          "title": "[Feature] Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
          "status": "Idea",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8225,
      "type": "Issue",
      "title": "[Bug] Panic in physical_ibl::cubemap_image (49152 != 65472) with physical-pbr=1 on TTW 3.4 mount",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8225",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "avamatic",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "crash",
          "color": "b60205"
        }
      ],
      "updatedAt": "2026-12-16T17:24:24Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Reflections and environment light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8241,
          "title": "fix(physical-ibl): initialize complete cubemap mip chains",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8241",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8226,
      "type": "Issue",
      "title": "[Performance] Terrain shadows: eliminate cell-crossing hitches, redundant GPU work, and statics loader thrashing (follow-up to #8202)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8226",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T09:22:42Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Shadows",
      "roadmap": "Later",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8238,
          "title": "Terrain shadows: GPU max-mip pyramid, persistent uploads, CPU elision (#8226, slice 3)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8238",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        8201
      ],
      "transitiveUnlocks": [
        8201
      ],
      "transitiveRoadmapUnlocks": [
        8201
      ],
      "isBlocked": false
    },
    {
      "number": 8253,
      "type": "Issue",
      "title": "[Feature] Volumetric clouds: the ground shadow's brightness step between the carved region and the envelope beyond (follow-up to #8230)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8253",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-15T22:31:53Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#8230",
        "blocker_refs": [
          8230
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8230
      ],
      "activeBlockers": [
        8230
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8261,
      "type": "Issue",
      "title": "[Bug] Parallax: relief edges serrated close up in exteriors since #8233 (the UV Jacobian is taken from the absolute world position)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8261",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T12:46:35Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Terrain",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8273,
          "title": "Parallax: take the UV Jacobian's position derivatives camera-relative, so relief edges are not serrated close up in exteriors",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8273",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8266,
      "type": "Issue",
      "title": "[Feature] Texture streaming on by default",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-16T17:19:22Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8412,
          "title": "Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8412",
          "state": "OPEN",
          "isDraft": false,
          "reviewDecision": null,
          "changedFiles": [
            "docs/design/benchmark-mode.md",
            "docs/design/settings-page.md",
            "docs/design/streaming-hitches.md",
            "docs/settings-reference.md",
            "docs/spec-notes/quality-presets.md",
            "engine/nvforever/src/main.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/texture_streaming.rs",
            "engine/vendor/README.md",
            "tools/smoke/scenarios/23030-texture-streaming-on.toml",
            "tools/smoke/scenarios/23160-texture-streaming-default.toml"
          ]
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/design/benchmark-mode.md",
        "docs/design/settings-page.md",
        "docs/design/streaming-hitches.md",
        "docs/settings-reference.md",
        "docs/spec-notes/quality-presets.md",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/texture_streaming.rs",
        "engine/vendor/README.md",
        "tools/smoke/scenarios/23030-texture-streaming-on.toml",
        "tools/smoke/scenarios/23160-texture-streaming-default.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8272,
      "type": "Issue",
      "title": "[Bug] NPC eyes look wrong with DRAGBODY's NPC mods (Brotherhood Reforged) (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8272",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-15T22:39:17Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8276,
      "type": "Issue",
      "title": "[Crash] ALCS (lamp shadows) holds 0.25-1.5 GB the memory budget never counts or sheds, and its cube textures are the first allocation to fail in half of GPU out-of-memory crashes (0.9.x)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8276",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "crash",
          "color": "b60205"
        },
        {
          "name": "in progress",
          "color": "c2e0c6"
        },
        {
          "name": "performance",
          "color": "30469a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-16T07:21:39Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Shadows",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "#8308 merged 16 December: check what is left",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [
          8308
        ],
        "impl_refs": [],
        "prose_only": false,
        "kind": "verify_close",
        "resolvedRefs": {
          "8308": {
            "number": 8308,
            "title": "ALCS: hard pool caps, a GPU-budget limit on lamps, and ALCS steps in the memory shed",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/8308",
            "state": "MERGED",
            "isDraft": false
          }
        }
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        7877
      ],
      "transitiveUnlocks": [
        7877
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8283,
      "type": "Issue",
      "title": "[Bug] Severe frame drops standing near the lit campfire at Camp Golf (only when close, not when merely on screen); suspected physical lighting on the player",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8283",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T16:09:50Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8285,
      "type": "Issue",
      "title": "[Differs] A light created by script (PlaceAtMe of a LIGH) sheds no visible light in the original",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8285",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "labels": [
        {
          "name": "parity",
          "color": "5319e7"
        }
      ],
      "updatedAt": "2026-12-16T07:21:10Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Lighting",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8334,
      "type": "Issue",
      "title": "[Bug] Authored reflections: SceneCubeCamera and RoomProbe miss SlotAware (broken across seamless doors), staged lamps leak into probes, and SceneCubeFilter leaks GeneratedEnvironmentMapLight",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8334",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T17:10:55Z",
      "boardStatus": "In progress",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Reflections and environment light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8369,
          "title": "Authored reflections: keep SceneCubeCamera and RoomProbe slot-aware, exclude staged lamps, and clean up filters",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8369",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8335,
      "type": "Issue",
      "title": "[Bug] Screen-space reflections: mip pyramid bleeds stale pixels outside upscaler render rect, shifts on odd viewport sizes, and skips spatial filter on native fallback",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8335",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T17:13:00Z",
      "boardStatus": "In progress",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Reflections and environment light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8378,
          "title": "Screen-space reflections: size single-sample copy to active rect, fix odd-dimension mip drift, and track PreparedUpscale",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8378",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8336,
      "type": "Issue",
      "title": "[Bug] Surface buffer & SSR: VRAM pinned when ViewTarget is removed, missing HDR/f16 finite guards, and Physical lighting roughness/bent-normal mismatches",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8336",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T07:20:54Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Reflections and environment light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8337,
      "type": "Issue",
      "title": "[Bug] Outdoor bounce light: exact float equality in source_watch and LampScan repacks XEMI windows and lamps every 2-3 s, starving probe sweeps",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8337",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T17:18:22Z",
      "boardStatus": "In progress",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8398,
          "title": "Outdoor bounce light: add perceptual tolerance to source_watch and LampScan, and prioritize active blends",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8398",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8338,
      "type": "Issue",
      "title": "[Bug] Outdoor bounce light: single-submission multi-batch encoding defeats WDDM TDR cap, unbudgeted secondary ray queries, and negative-range lamps pollute the lamp grid",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8338",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-16T07:21:11Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8339,
      "type": "Issue",
      "title": "[Bug] Ray-traced bounce light: New Game from the main menu and Seamless Doors crossings unconditionally fail RTGI entry",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8339",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T07:20:49Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8340,
      "type": "Issue",
      "title": "[Bug] Ray-traced shadows, contact rays & SSGI: NaN/Inf rays can reach rayQueryInitialize, and +Inf HDR pixels spread NaN blocks in SSGI",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8340",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T18:23:58Z",
      "boardStatus": "In progress",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8407,
          "title": "RT shadows, bounce contact, RTGI & SSGI: guard rayQueryInitialize against NaN/Inf rays and clamp +Inf HDR radiance",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8407",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8341,
      "type": "Issue",
      "title": "[Bug] Bounce light lifecycle & budget: TOCTOU race on link.install, taken_away permanent Why::Late kill, deferred-budget double-counting, and out-of-window NaN transform refusal",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8341",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T07:20:46Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8342,
      "type": "Issue",
      "title": "[Bug] Bounce light settings, SSGI coexistence & live updates: exterior RTGI cuts outdoor SSGI, RT settings greying gaps, TorchWatch 10 Hz churn, and stale binding check",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8342",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T07:20:45Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8367,
      "type": "Issue",
      "title": "[Bug] Launcher: no hint on the ray-traced rows where the game's known-crash rule will refuse them (AMD integrated graphics under Windows)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8367",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T12:45:43Z",
      "boardStatus": "In progress",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Settings and presets",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8393,
          "title": "Launcher: hint on the ray-traced rows where the known-crash rule may apply (#8367)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8393",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        },
        {
          "number": 8406,
          "title": "Launcher: a hint on the ray-traced rows where the game's known-crash rule will refuse them",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8406",
          "state": "CLOSED",
          "isDraft": true,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8368,
      "type": "Issue",
      "title": "[Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8368",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T17:19:36Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8371,
      "type": "Issue",
      "title": "[Bug] A hard-edged patch without clouds at the top of the view at the highest field of view: the sky's sort bias also moves the cloud triangles behind the sky dome",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8371",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T08:54:03Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8377,
      "type": "PullRequest",
      "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-17T09:06:17Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Reflections and environment light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/reflection_cube.rs",
        "engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs",
        "engine/nvforever/src/env_light_log.rs",
        "engine/nvforever/src/lights.rs",
        "engine/nvforever/src/physical_ibl.rs",
        "engine/nvforever/src/reflection_sky.rs",
        "docs/design/graphics-enhanced.md",
        "docs/design/tonemapping-presets.md",
        "docs/spec-notes/pbr-materials.md",
        "engine/nvf-assets/src/pbr_field/reflect.rs",
        "engine/nvf-assets/src/reflection_cube/tests.rs",
        "engine/nvforever/src/environment_light.rs",
        "engine/nvforever/src/environment_light/tests.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/reflection_sky/room_probes.rs",
        "engine/nvforever/src/reflection_sky/tests.rs",
        "engine/nvforever/src/scene_cube.rs",
        "tools/smoke/scenarios/00290-reflection-lake.toml",
        "tools/smoke/scenarios/00840-rtgi-entry-physical.toml",
        "tools/smoke/scenarios/10010-scope-3d-lens.toml",
        "tools/smoke/scenarios/10020-scope-3d-lens-tube.toml",
        "tools/smoke/scenarios/10030-scope-3d-lens-night.toml",
        "tools/smoke/scenarios/10040-scope-3d-lens-shots.toml",
        "tools/smoke/scenarios/10050-scope-3d-lens-interior.toml",
        "tools/smoke/scenarios/20820-pbr-reflect-field.toml",
        "tools/smoke/scenarios/20830-pbr-reflect-field-off.toml",
        "tools/smoke/scenarios/20840-authored-reflections-sky.toml",
        "tools/smoke/scenarios/20850-authored-reflections-off.toml",
        "tools/smoke/scenarios/20870-authored-reflections-room.toml",
        "tools/smoke/scenarios/20880-scene-reflections-capture.toml",
        "tools/smoke/scenarios/21440-visual-preset-stage2-env.toml",
        "tools/smoke/scenarios/21840-physical-lighting.toml",
        "tools/smoke/scenarios/21850-physical-lighting-volumetric.toml",
        "tools/smoke/scenarios/22020-rt-bounce-physical-default.toml",
        "tools/smoke/scenarios/22830-hidden-valley-command-room-light.toml",
        "tools/smoke/scenarios/22950-physical-authored-reflections-sky.toml",
        "tools/smoke/scenarios/22960-physical-authored-reflections-room.toml",
        "tools/smoke/scenarios/22970-physical-authored-env-light-log.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/reflection_cube.rs",
            "engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs",
            "engine/nvforever/src/env_light_log.rs",
            "engine/nvforever/src/lights.rs",
            "engine/nvforever/src/physical_ibl.rs",
            "engine/nvforever/src/reflection_sky.rs",
            "docs/design/graphics-enhanced.md",
            "docs/design/tonemapping-presets.md",
            "engine/nvf-assets/src/pbr_field/reflect.rs",
            "engine/nvf-assets/src/reflection_cube/tests.rs",
            "engine/nvforever/src/environment_light.rs",
            "engine/nvforever/src/environment_light/tests.rs",
            "engine/nvforever/src/reflection_sky/room_probes.rs",
            "engine/nvforever/src/reflection_sky/tests.rs",
            "engine/nvforever/src/scene_cube.rs"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8385,
      "type": "Issue",
      "title": "[Bug] Prospector Saloon: the table lanterns' glow is cut off in a hard line by the tabletop (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8385",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "updatedAt": "2026-12-17T16:09:49Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Effects and particles",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8395,
      "type": "PullRequest",
      "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "ghState": "OPEN",
      "isDraft": true,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-16T13:15:25Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "engine/nvforever/src/rtgi_volume.wesl",
        "docs/design/graphics-enhanced.md",
        "docs/design/rtgi-volume.md",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-shader-tests/tests/camera_relative_derivatives.rs",
        "engine/nvf-shader-tests/tests/rt_shadows_hook.rs",
        "engine/nvforever/src/mesh_blend_shader_tests.rs",
        "engine/nvforever/src/rtgi_volume/tests.rs",
        "engine/vendor/README.md"
      ],
      "fileOverlaps": [
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/mesh_blend_shader_tests.rs",
            "engine/nvforever/src/rtgi_volume/tests.rs"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8396,
      "type": "PullRequest",
      "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "ghState": "OPEN",
      "isDraft": true,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-16T11:23:07Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "The cloud PRs (#7861, #8203, #8079) merging first",
        "blocker_refs": [
          7861,
          8203,
          8079
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/physical_aerial.wesl",
        "engine/nvforever/src/physical_aerial/medium.rs",
        "engine/nvforever/src/physical_aerial_lut.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "docs/spec-notes/current-weather-percent.md",
        "docs/spec-notes/quality-presets.md",
        "docs/spec-notes/world.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvf-shader-tests/tests/physical_pbr.rs",
        "engine/nvf-shader-tests/tests/support/mod.rs",
        "engine/nvforever/src/atmo_luts.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/dev_aids.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/settings.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs",
        "tools/smoke/scenarios/23020-cloud-height-steps.toml",
        "tools/smoke/scenarios/23020-weather-fade-volumetric-clouds-stretched.toml",
        "tools/smoke/scenarios/23060-cloud-ground-carved.toml",
        "tools/smoke/scenarios/23070-cloud-ground-carved-frozen.toml",
        "tools/smoke/scenarios/23150-physical-air-medium.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8620,
          "title": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/nvf-shader-tests/tests/support/mod.rs",
            "engine/nvforever/src/atmo_luts.rs"
          ]
        },
        {
          "number": 8266,
          "title": "[Feature] Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
          "status": "Idea",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": true,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/physical_aerial.wesl",
            "engine/nvforever/src/physical_aerial/medium.rs",
            "engine/nvforever/src/physical_aerial_lut.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvf-shader-tests/tests/physical_pbr.rs",
            "engine/nvf-shader-tests/tests/support/mod.rs",
            "engine/nvforever/src/atmo_luts.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": true,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        }
      ],
      "directBlockers": [
        7861,
        8079,
        8203
      ],
      "activeBlockers": [
        8079
      ],
      "directUnlocks": [
        6469,
        8397
      ],
      "transitiveUnlocks": [
        6469,
        6470,
        8397,
        8588,
        8596
      ],
      "transitiveRoadmapUnlocks": [
        6469,
        6470,
        8397
      ],
      "isBlocked": true
    },
    {
      "number": 8397,
      "type": "PullRequest",
      "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "ghState": "OPEN",
      "isDraft": true,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-16T22:04:48Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "#8396",
        "blocker_refs": [
          8396
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": true,
      "changedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/physical_aerial.wesl",
        "engine/nvforever/src/physical_aerial/medium.rs",
        "engine/nvforever/src/physical_aerial_lut.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "docs/spec-notes/current-weather-percent.md",
        "docs/spec-notes/quality-presets.md",
        "docs/spec-notes/world.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvf-shader-tests/tests/physical_pbr.rs",
        "engine/nvf-shader-tests/tests/support/mod.rs",
        "engine/nvforever/src/atmo_luts.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/dev_aids.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/settings.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs",
        "tools/smoke/scenarios/23020-cloud-height-steps.toml",
        "tools/smoke/scenarios/23020-weather-fade-volumetric-clouds-stretched.toml",
        "tools/smoke/scenarios/23060-cloud-ground-carved.toml",
        "tools/smoke/scenarios/23070-cloud-ground-carved-frozen.toml",
        "tools/smoke/scenarios/23150-physical-air-medium.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8620,
          "title": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/nvf-shader-tests/tests/support/mod.rs",
            "engine/nvforever/src/atmo_luts.rs"
          ]
        },
        {
          "number": 8266,
          "title": "[Feature] Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
          "status": "Idea",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": true,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/physical_aerial.wesl",
            "engine/nvforever/src/physical_aerial/medium.rs",
            "engine/nvforever/src/physical_aerial_lut.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvf-shader-tests/tests/physical_pbr.rs",
            "engine/nvf-shader-tests/tests/support/mod.rs",
            "engine/nvforever/src/atmo_luts.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": true,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        }
      ],
      "directBlockers": [
        8396
      ],
      "activeBlockers": [
        8396
      ],
      "directUnlocks": [
        6469
      ],
      "transitiveUnlocks": [
        6469,
        6470,
        8588,
        8596
      ],
      "transitiveRoadmapUnlocks": [
        6469,
        6470
      ],
      "isBlocked": true
    },
    {
      "number": 8403,
      "type": "Issue",
      "title": "[Bug] Physical sky brightness changes rapidly around 06:01 and 20:19 in clear Mojave weather",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8403",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-16T22:27:28Z",
      "boardStatus": "Done",
      "status": "Done",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [
        {
          "number": 8428,
          "title": "Physical sky: no step at dawn or at the end of dusk (#8403)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8428",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8523,
      "type": "Issue",
      "title": "[Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8523",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-17T08:22:00Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8527,
      "type": "Issue",
      "title": "Smoke: rt-bounce-light-row judges a first start's kernel build time and fails when the driver's shader cache is cold",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8527",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "build",
          "color": "fbca04"
        }
      ],
      "updatedAt": "2026-12-17T08:22:02Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "The change is #8547 (draft)",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [
          8547
        ],
        "prose_only": false,
        "kind": "has_fix_pr",
        "resolvedRefs": {
          "8547": {
            "number": 8547,
            "title": "Smoke: rt-bounce-light-row runs as the second start of a pair, so a cold driver cache no longer fails it (#8527)",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/8547",
            "state": "OPEN",
            "isDraft": true
          }
        }
      },
      "linkedPrs": [
        {
          "number": 8547,
          "title": "Smoke: rt-bounce-light-row runs as the second start of a pair, so a cold driver cache no longer fails it (#8527)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8547",
          "state": "OPEN",
          "isDraft": true,
          "reviewDecision": null,
          "changedFiles": [
            "tools/smoke/scenarios/21985-rt-bounce-light-first-start.toml",
            "tools/smoke/scenarios/21990-rt-bounce-light-row.toml"
          ]
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [
        "tools/smoke/scenarios/21985-rt-bounce-light-first-start.toml",
        "tools/smoke/scenarios/21990-rt-bounce-light-row.toml"
      ],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8535,
      "type": "Issue",
      "title": "[Feature] Ambient occlusion and bounce light: prepare the shared depth once",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8535",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:20:21Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        8536,
        8634
      ],
      "transitiveUnlocks": [
        8536,
        8634
      ],
      "transitiveRoadmapUnlocks": [
        8634
      ],
      "isBlocked": false
    },
    {
      "number": 8536,
      "type": "Issue",
      "title": "[Feature] Try computing ambient occlusion and bounce light in one half-resolution march",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8536",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:20:24Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Bounce light and ray tracing",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "After #8535",
        "blocker_refs": [
          8535
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8535
      ],
      "activeBlockers": [
        8535
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8538,
      "type": "Issue",
      "title": "[Feature] Combine the final full-screen passes that only read their own pixel",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8538",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T08:20:27Z",
      "boardStatus": "In progress",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "Colour, HDR and post",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8586,
      "type": "Issue",
      "title": "[Bug] Scene reflections: on a first start the captured cube can hold only the clear colour, and a still camera keeps it",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8586",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-17T16:32:16Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Reflections and environment light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "The fix is #8600 (ready)",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [
          8600
        ],
        "prose_only": false,
        "kind": "has_fix_pr",
        "resolvedRefs": {
          "8600": {
            "number": 8600,
            "title": "Scene reflections: a capture drawn while its pipelines compiled is taken again (#8586)",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/8600",
            "state": "MERGED",
            "isDraft": false
          }
        }
      },
      "linkedPrs": [
        {
          "number": 8600,
          "title": "Scene reflections: a capture drawn while its pipelines compiled is taken again (#8586)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8600",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8587,
      "type": "Issue",
      "title": "[Perf] Volumetric atmosphere: scene-depth cloud ray culling, time-sliced shadow maps, and compute scheduling",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8587",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "updatedAt": "2026-12-17T10:09:50Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Performance and memory",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "Slice 2 shadow slices wait on #7861, #8238 (Slice 1 unblocked)",
        "blocker_refs": [
          7861,
          8238
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        7861,
        8238
      ],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8588,
      "type": "Issue",
      "title": "[Feature] Volumetric air: temporal shadow filtering, blue-noise froxel dithering, and shadowed local lights",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8588",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T10:09:51Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Fog, air and volumetric light",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "Coordinates with #6469, #6470",
        "blocker_refs": [
          6469,
          6470
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        6469,
        6470
      ],
      "activeBlockers": [
        6469,
        6470
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8589,
      "type": "Issue",
      "title": "[Feature] Far atmosphere integration: shadow-modulated aerial godrays, spatial sky-irradiance probes, and storm rain curtains",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8589",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T10:47:15Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "Cloud stack (#7861, #8203, #8151, #8079, #8230)",
        "blocker_refs": [
          7861,
          8203,
          8151,
          8079,
          8230
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        7861,
        8079,
        8151,
        8203,
        8230
      ],
      "activeBlockers": [
        8079,
        8230
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8590,
      "type": "Issue",
      "title": "[Feature] Water reflections: simplified temporal cloud reflection march and SSR volumetric exclusion",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8590",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T10:09:54Z",
      "boardStatus": "Ready",
      "status": "Ready",
      "staleOnBoard": false,
      "area": "Water",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8595,
      "type": "Issue",
      "title": "[Feature] Volumetric clouds: weather-scaled sun tap, extinction-weighted phase, sky-paraboloid ambient, and low-end march options",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8595",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T10:09:56Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "Cloud stack (#7861, #8203, #8151, #8079, #8230) and #8429",
        "blocker_refs": [
          7861,
          8203,
          8151,
          8079,
          8230,
          8429
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        7861,
        8079,
        8151,
        8203,
        8230,
        8429
      ],
      "activeBlockers": [
        8079,
        8230,
        8429
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8596,
      "type": "Issue",
      "title": "[Feature] Next-gen Mojave atmosphere: localized weather fronts, spectral transmittance, and volumetric fog shadows",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8596",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "updatedAt": "2026-12-17T10:09:57Z",
      "boardStatus": "Idea",
      "status": "Idea",
      "staleOnBoard": false,
      "area": "Sky, clouds and weather",
      "roadmap": "Not on it",
      "waitsOn": {
        "raw": "#5492, #6469, #6470, cloud stack",
        "blocker_refs": [
          5492,
          6469,
          6470
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        5492,
        6469,
        6470
      ],
      "activeBlockers": [
        5492,
        6469,
        6470
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8598,
      "type": "Issue",
      "title": "[Bug] Heat haze and the Physical sky's clearness read the weather record's fog and miss a script's or a code mod's fog change",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8598",
      "ghState": "CLOSED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        }
      ],
      "updatedAt": "2026-12-17T16:35:23Z",
      "boardStatus": "In review",
      "status": "Done",
      "staleOnBoard": true,
      "area": "Fog, air and volumetric light",
      "roadmap": "Now",
      "waitsOn": {
        "raw": "The fix is #8622 (ready); it and the cloud PRs touch the same lines, so the second to land merges main",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [
          8622
        ],
        "prose_only": false,
        "kind": "has_fix_pr",
        "resolvedRefs": {
          "8622": {
            "number": 8622,
            "title": "Heat haze and the Physical sky's clearness read the fog the sky draws (#8598)",
            "url": "https://github.com/LootJunkieAzza/NVForever/pull/8622",
            "state": "MERGED",
            "isDraft": false
          }
        }
      },
      "linkedPrs": [
        {
          "number": 8622,
          "title": "Heat haze and the Physical sky's clearness read the fog the sky draws (#8598)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8622",
          "state": "MERGED",
          "isDraft": false,
          "reviewDecision": null
        }
      ],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8634,
      "type": "Issue",
      "title": "[Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8634",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "labels": [],
      "updatedAt": "2026-12-17T14:07:38Z",
      "boardStatus": "In review",
      "status": "In review",
      "staleOnBoard": false,
      "area": "Materials and characters",
      "roadmap": "Next",
      "waitsOn": {
        "raw": "#8641 (slice a) with the maintainer; slices b and c wait for #8535",
        "blocker_refs": [
          8641,
          8535
        ],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "blocked_by_issue",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": {
        "total": 0,
        "completed": 0,
        "percentCompleted": 0
      },
      "onBoard": true,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [
        8535,
        8641
      ],
      "activeBlockers": [
        8535,
        8641
      ],
      "directUnlocks": [],
      "transitiveUnlocks": [],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": true
    },
    {
      "number": 8141,
      "type": "PullRequest",
      "title": "Screen-space skin scattering: report runs of skipped frames (diagnostic for #5450)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8141",
      "ghState": "MERGED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "",
      "labels": [],
      "updatedAt": "2026-12-15T00:43:09Z",
      "boardStatus": "External",
      "status": "Done",
      "staleOnBoard": false,
      "area": "External (off-board)",
      "roadmap": "External",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": false,
      "changedFiles": [
        "engine/nvforever/src/sss/screen.rs",
        "tools/smoke/scenarios/23140-ttw-citadel-initiates-skin.toml"
      ],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        5450
      ],
      "transitiveUnlocks": [
        5450
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8230,
      "type": "PullRequest",
      "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "",
      "labels": [],
      "updatedAt": "2026-12-17T17:04:31Z",
      "boardStatus": "External",
      "status": "In review",
      "staleOnBoard": false,
      "area": "External (off-board)",
      "roadmap": "External",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": false,
      "changedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "docs/spec-notes/current-weather-percent.md",
        "docs/spec-notes/quality-presets.md",
        "docs/spec-notes/world.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/dev_aids.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/settings.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs",
        "tools/smoke/scenarios/23020-cloud-height-steps.toml",
        "tools/smoke/scenarios/23020-weather-fade-volumetric-clouds-stretched.toml",
        "tools/smoke/scenarios/23060-cloud-ground-carved.toml",
        "tools/smoke/scenarios/23070-cloud-ground-carved-frozen.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8620,
          "title": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8266,
          "title": "[Feature] Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
          "status": "Idea",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        8253,
        8589,
        8595
      ],
      "transitiveUnlocks": [
        8253,
        8589,
        8595
      ],
      "transitiveRoadmapUnlocks": [
        8253
      ],
      "isBlocked": false
    },
    {
      "number": 8238,
      "type": "PullRequest",
      "title": "Terrain shadows: GPU max-mip pyramid, persistent uploads, CPU elision (#8226, slice 3)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8238",
      "ghState": "MERGED",
      "isDraft": false,
      "reviewDecision": null,
      "author": "",
      "labels": [],
      "updatedAt": "2026-12-17T09:22:41Z",
      "boardStatus": "External",
      "status": "Done",
      "staleOnBoard": false,
      "area": "External (off-board)",
      "roadmap": "External",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": false,
      "changedFiles": [
        "engine/nvforever/src/sun_heightfield_mips.wesl",
        "engine/nvforever/src/terrain_shadows.rs",
        "docs/design/far-shadows.md",
        "engine/nvforever/src/sun_heightfield.rs"
      ],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        8587
      ],
      "transitiveUnlocks": [
        8587
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8279,
      "type": "PullRequest",
      "title": "Observer batch o45: wall gap settled, GenericAddForm edges and the whetstone observed",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8279",
      "ghState": "OPEN",
      "isDraft": true,
      "reviewDecision": null,
      "author": "",
      "labels": [],
      "updatedAt": "2026-12-16T20:03:44Z",
      "boardStatus": "External",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "External (off-board)",
      "roadmap": "External",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": false,
      "changedFiles": [
        "crates/fnv-game/src/nvse_lists.rs",
        "crates/fnv-game/tests/synthetic.rs",
        "docs/handoff/contested-rules.md",
        "docs/handoff/observer-checks/4884-placeatme-light-sheds-light.md",
        "docs/handoff/observer-checks/5682-gap-behind-retaining-wall.md",
        "docs/handoff/observer-checks/5857-dawn-horizon-before-sunrise.md",
        "docs/handoff/observer-checks/6068-root-body-pose.md",
        "docs/handoff/observer-checks/7902-generic-form-index-edges.md",
        "docs/handoff/observer-checks/7902-rules-on-hypothesis.md",
        "docs/handoff/observer-checks/7902-say-to-listener-look.md",
        "docs/spec-notes/dead-on-spawn.md",
        "docs/spec-notes/world.md"
      ],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        5682
      ],
      "transitiveUnlocks": [
        5682
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8429,
      "type": "Issue",
      "title": "[Feature] Volumetric clouds: give overcast more depth and preserve detail in sunlit clouds overhead",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8429",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "",
      "labels": [],
      "updatedAt": "2026-12-16T17:19:44Z",
      "boardStatus": "External",
      "status": "In progress",
      "staleOnBoard": false,
      "area": "External (off-board)",
      "roadmap": "External",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": false,
      "changedFiles": [],
      "fileOverlaps": [],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        8595
      ],
      "transitiveUnlocks": [
        8595
      ],
      "transitiveRoadmapUnlocks": [],
      "isBlocked": false
    },
    {
      "number": 8641,
      "type": "PullRequest",
      "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "ghState": "OPEN",
      "isDraft": false,
      "reviewDecision": null,
      "author": "",
      "labels": [],
      "updatedAt": "2026-12-17T17:14:10Z",
      "boardStatus": "External",
      "status": "In review",
      "staleOnBoard": false,
      "area": "External (off-board)",
      "roadmap": "External",
      "waitsOn": {
        "raw": "",
        "blocker_refs": [],
        "reverse_parked_refs": [],
        "merged_verify_refs": [],
        "impl_refs": [],
        "prose_only": false,
        "kind": "none",
        "resolvedRefs": {}
      },
      "linkedPrs": [],
      "closingIssues": [],
      "parent": null,
      "subIssuesSummary": null,
      "onBoard": false,
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/surface_buffer.wesl",
        "engine/nvforever/src/codemod_pbr.wesl",
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/surface_buffer_count.wesl",
        "engine/nvforever/src/surface_buffer_view.wesl",
        "engine/nvforever/src/terrain.wesl",
        "engine/nvforever/src/tree.wesl",
        "engine/vendor/bevy_pbr/src/render/pbr.wesl",
        "docs/design/graphics-enhanced.md",
        "engine/nvf-shader-tests/tests/surface_buffer.rs",
        "engine/nvforever/src/surface_buffer.rs",
        "engine/nvforever/src/surface_buffer/view.rs",
        "engine/vendor/README.md",
        "tools/smoke/scenarios/23000-surface-buffer-view-single-sample.toml",
        "tools/smoke/scenarios/23010-surface-buffer-view-msaa.toml",
        "tools/smoke/scenarios/23170-surface-buffer-view-bounce.toml"
      ],
      "fileOverlaps": [
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/surface_buffer.wesl",
            "engine/nvforever/src/codemod_pbr.wesl",
            "engine/nvforever/src/grass.wesl",
            "engine/nvforever/src/surface_buffer_count.wesl",
            "engine/nvforever/src/surface_buffer_view.wesl",
            "engine/nvforever/src/terrain.wesl",
            "engine/nvforever/src/tree.wesl",
            "engine/vendor/bevy_pbr/src/render/pbr.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/nvf-shader-tests/tests/surface_buffer.rs",
            "engine/nvforever/src/surface_buffer.rs",
            "engine/nvforever/src/surface_buffer/view.rs",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/grass.wesl",
            "engine/nvforever/src/tree.wesl",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ],
      "directBlockers": [],
      "activeBlockers": [],
      "directUnlocks": [
        8634
      ],
      "transitiveUnlocks": [
        8634
      ],
      "transitiveRoadmapUnlocks": [
        8634
      ],
      "isBlocked": false
    }
  ],
  "edges": [
    {
      "from": 8396,
      "to": 8397,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 8396,
      "source": "waits_on"
    },
    {
      "from": 8203,
      "to": 8396,
      "source": "waits_on"
    },
    {
      "from": 8079,
      "to": 8396,
      "source": "waits_on"
    },
    {
      "from": 8396,
      "to": 6469,
      "source": "waits_on"
    },
    {
      "from": 8397,
      "to": 6469,
      "source": "waits_on"
    },
    {
      "from": 5229,
      "to": 6476,
      "source": "waits_on"
    },
    {
      "from": 5229,
      "to": 6474,
      "source": "waits_on"
    },
    {
      "from": 8230,
      "to": 8253,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 8203,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 8151,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 8079,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 6874,
      "source": "waits_on"
    },
    {
      "from": 8079,
      "to": 5492,
      "source": "waits_on"
    },
    {
      "from": 8069,
      "to": 7082,
      "source": "waits_on"
    },
    {
      "from": 4698,
      "to": 6470,
      "source": "waits_on"
    },
    {
      "from": 6469,
      "to": 6470,
      "source": "waits_on"
    },
    {
      "from": 4698,
      "to": 4916,
      "source": "waits_on"
    },
    {
      "from": 5649,
      "to": 5373,
      "source": "waits_on"
    },
    {
      "from": 6472,
      "to": 3780,
      "source": "waits_on"
    },
    {
      "from": 5962,
      "to": 6468,
      "source": "waits_on"
    },
    {
      "from": 4193,
      "to": 6468,
      "source": "waits_on"
    },
    {
      "from": 7344,
      "to": 2734,
      "source": "waits_on"
    },
    {
      "from": 6151,
      "to": 1503,
      "source": "waits_on"
    },
    {
      "from": 8226,
      "to": 8201,
      "source": "waits_on"
    },
    {
      "from": 5831,
      "to": 7524,
      "source": "waits_on"
    },
    {
      "from": 8141,
      "to": 5450,
      "source": "waits_on"
    },
    {
      "from": 8276,
      "to": 7877,
      "source": "waits_on"
    },
    {
      "from": 8279,
      "to": 5682,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 8587,
      "source": "waits_on"
    },
    {
      "from": 8238,
      "to": 8587,
      "source": "waits_on"
    },
    {
      "from": 6469,
      "to": 8588,
      "source": "waits_on"
    },
    {
      "from": 6470,
      "to": 8588,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 8589,
      "source": "waits_on"
    },
    {
      "from": 8203,
      "to": 8589,
      "source": "waits_on"
    },
    {
      "from": 8151,
      "to": 8589,
      "source": "waits_on"
    },
    {
      "from": 8079,
      "to": 8589,
      "source": "waits_on"
    },
    {
      "from": 8230,
      "to": 8589,
      "source": "waits_on"
    },
    {
      "from": 7861,
      "to": 8595,
      "source": "waits_on"
    },
    {
      "from": 8203,
      "to": 8595,
      "source": "waits_on"
    },
    {
      "from": 8151,
      "to": 8595,
      "source": "waits_on"
    },
    {
      "from": 8079,
      "to": 8595,
      "source": "waits_on"
    },
    {
      "from": 8230,
      "to": 8595,
      "source": "waits_on"
    },
    {
      "from": 8429,
      "to": 8595,
      "source": "waits_on"
    },
    {
      "from": 5492,
      "to": 8596,
      "source": "waits_on"
    },
    {
      "from": 6469,
      "to": 8596,
      "source": "waits_on"
    },
    {
      "from": 6470,
      "to": 8596,
      "source": "waits_on"
    },
    {
      "from": 8641,
      "to": 8634,
      "source": "waits_on"
    },
    {
      "from": 8535,
      "to": 8634,
      "source": "waits_on"
    },
    {
      "from": 8535,
      "to": 8536,
      "source": "waits_on"
    }
  ],
  "needsTriage": [
    {
      "number": 8641,
      "type": "PullRequest",
      "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "createdAt": "2026-12-17T16:12:08Z",
      "updatedAt": "2026-12-17T17:14:10Z",
      "labels": [],
      "suggestedArea": "Materials and characters",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/surface_buffer.wesl",
        "engine/nvforever/src/codemod_pbr.wesl",
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/surface_buffer_count.wesl",
        "engine/nvforever/src/surface_buffer_view.wesl",
        "engine/nvforever/src/terrain.wesl",
        "engine/nvforever/src/tree.wesl",
        "engine/vendor/bevy_pbr/src/render/pbr.wesl"
      ],
      "matchedKeywords": [
        "material",
        "roughness"
      ],
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/surface_buffer.wesl",
        "engine/nvforever/src/codemod_pbr.wesl",
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/surface_buffer_count.wesl",
        "engine/nvforever/src/surface_buffer_view.wesl",
        "engine/nvforever/src/terrain.wesl",
        "engine/nvforever/src/tree.wesl",
        "engine/vendor/bevy_pbr/src/render/pbr.wesl",
        "docs/design/graphics-enhanced.md",
        "engine/nvf-shader-tests/tests/surface_buffer.rs",
        "engine/nvforever/src/surface_buffer.rs",
        "engine/nvforever/src/surface_buffer/view.rs",
        "engine/vendor/README.md",
        "tools/smoke/scenarios/23000-surface-buffer-view-single-sample.toml",
        "tools/smoke/scenarios/23010-surface-buffer-view-msaa.toml",
        "tools/smoke/scenarios/23170-surface-buffer-view-bounce.toml"
      ],
      "activeAreaItems": [
        {
          "number": 8634,
          "title": "[Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8634",
          "status": "In review",
          "roadmap": "Next",
          "unblocks": 0
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/surface_buffer.wesl",
            "engine/nvforever/src/codemod_pbr.wesl",
            "engine/nvforever/src/grass.wesl",
            "engine/nvforever/src/surface_buffer_count.wesl",
            "engine/nvforever/src/surface_buffer_view.wesl",
            "engine/nvforever/src/terrain.wesl",
            "engine/nvforever/src/tree.wesl",
            "engine/vendor/bevy_pbr/src/render/pbr.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/nvf-shader-tests/tests/surface_buffer.rs",
            "engine/nvforever/src/surface_buffer.rs",
            "engine/nvforever/src/surface_buffer/view.rs",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/grass.wesl",
            "engine/nvforever/src/tree.wesl",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ]
    },
    {
      "number": 8551,
      "type": "PullRequest",
      "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "isDraft": true,
      "reviewDecision": null,
      "author": "spooknik",
      "createdAt": "2026-12-17T07:21:09Z",
      "updatedAt": "2026-12-17T16:58:43Z",
      "labels": [],
      "suggestedArea": "Reflections and environment light",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/reflection_cube.rs",
        "engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs",
        "engine/nvforever/src/env_light_log.rs",
        "engine/nvforever/src/lights.rs",
        "engine/nvforever/src/physical_ibl.rs",
        "engine/nvforever/src/reflection_sky.rs"
      ],
      "matchedKeywords": [
        "environment light",
        "physical lighting",
        "scene cube"
      ],
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/reflection_cube.rs",
        "engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs",
        "engine/nvforever/src/env_light_log.rs",
        "engine/nvforever/src/lights.rs",
        "engine/nvforever/src/physical_ibl.rs",
        "engine/nvforever/src/reflection_sky.rs",
        "docs/design/graphics-enhanced.md",
        "docs/design/tonemapping-presets.md",
        "docs/settings-reference.md",
        "docs/spec-notes/pbr-materials.md",
        "engine/nvf-assets/src/pbr_field/reflect.rs",
        "engine/nvf-assets/src/reflection_cube/tests.rs",
        "engine/nvforever/src/environment_light.rs",
        "engine/nvforever/src/environment_light/tests.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/reflection_sky/room_probes.rs",
        "engine/nvforever/src/reflection_sky/tests.rs",
        "engine/nvforever/src/scene_cube.rs",
        "tools/smoke/scenarios/00290-reflection-lake.toml",
        "tools/smoke/scenarios/00840-rtgi-entry-physical.toml",
        "tools/smoke/scenarios/10010-scope-3d-lens.toml",
        "tools/smoke/scenarios/10020-scope-3d-lens-tube.toml",
        "tools/smoke/scenarios/10030-scope-3d-lens-night.toml",
        "tools/smoke/scenarios/10040-scope-3d-lens-shots.toml",
        "tools/smoke/scenarios/10050-scope-3d-lens-interior.toml",
        "tools/smoke/scenarios/20820-pbr-reflect-field.toml",
        "tools/smoke/scenarios/20830-pbr-reflect-field-off.toml",
        "tools/smoke/scenarios/20840-authored-reflections-sky.toml",
        "tools/smoke/scenarios/20850-authored-reflections-off.toml",
        "tools/smoke/scenarios/20870-authored-reflections-room.toml",
        "tools/smoke/scenarios/20880-scene-reflections-capture.toml",
        "tools/smoke/scenarios/21440-visual-preset-stage2-env.toml",
        "tools/smoke/scenarios/21840-physical-lighting.toml",
        "tools/smoke/scenarios/21850-physical-lighting-volumetric.toml",
        "tools/smoke/scenarios/22020-rt-bounce-physical-default.toml",
        "tools/smoke/scenarios/22830-hidden-valley-command-room-light.toml",
        "tools/smoke/scenarios/22950-physical-authored-reflections-sky.toml",
        "tools/smoke/scenarios/22960-physical-authored-reflections-room.toml",
        "tools/smoke/scenarios/22970-physical-authored-env-light-log.toml",
        "tools/smoke/scenarios/22975-physical-scene-reflections-capture.toml",
        "tools/smoke/scenarios/22976-physical-scene-reflections-room.toml"
      ],
      "activeAreaItems": [
        {
          "number": 6467,
          "title": "[Feature] One environment light: one module owns each view's cube (sky light, authored reflections, the scene cube), then room projection and fills off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6467",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/reflection_cube.rs",
            "engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs",
            "engine/nvforever/src/env_light_log.rs",
            "engine/nvforever/src/lights.rs",
            "engine/nvforever/src/physical_ibl.rs",
            "engine/nvforever/src/reflection_sky.rs",
            "docs/design/graphics-enhanced.md",
            "docs/design/tonemapping-presets.md",
            "engine/nvf-assets/src/pbr_field/reflect.rs",
            "engine/nvf-assets/src/reflection_cube/tests.rs",
            "engine/nvforever/src/environment_light.rs",
            "engine/nvforever/src/environment_light/tests.rs",
            "engine/nvforever/src/reflection_sky/room_probes.rs",
            "engine/nvforever/src/reflection_sky/tests.rs",
            "engine/nvforever/src/scene_cube.rs"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ]
    },
    {
      "number": 8511,
      "type": "PullRequest",
      "title": "perf(shader,render): compose WESL outside the pipeline shader cache lock",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8511",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T05:57:04Z",
      "updatedAt": "2026-12-17T16:08:56Z",
      "labels": [],
      "suggestedArea": "Materials and characters",
      "confidence": "high",
      "matchedFiles": [
        "engine/vendor/bevy_render/src/render_resource/pipeline_cache.rs",
        "engine/vendor/bevy_shader/src/shader_cache.rs"
      ],
      "matchedKeywords": [
        "pipeline",
        "shader"
      ],
      "changedFiles": [
        "engine/vendor/bevy_render/src/render_resource/pipeline_cache.rs",
        "engine/vendor/bevy_shader/src/shader_cache.rs"
      ],
      "activeAreaItems": [
        {
          "number": 8634,
          "title": "[Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8634",
          "status": "In review",
          "roadmap": "Next",
          "unblocks": 0
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8550,
          "title": "perf(render,nvforever): expand startup pipeline replay cap and balance list pool workers",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8550",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/vendor/bevy_render/src/render_resource/pipeline_cache.rs"
          ]
        }
      ]
    },
    {
      "number": 8550,
      "type": "PullRequest",
      "title": "perf(render,nvforever): expand startup pipeline replay cap and balance list pool workers",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8550",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T07:02:48Z",
      "updatedAt": "2026-12-17T16:08:52Z",
      "labels": [],
      "suggestedArea": "Materials and characters",
      "confidence": "high",
      "matchedFiles": [
        "engine/vendor/bevy_render/src/render_resource/nvf_manifest.rs",
        "engine/vendor/bevy_render/src/render_resource/pipeline_cache.rs"
      ],
      "matchedKeywords": [
        "pipeline"
      ],
      "changedFiles": [
        "engine/vendor/bevy_render/src/render_resource/nvf_manifest.rs",
        "engine/vendor/bevy_render/src/render_resource/pipeline_cache.rs",
        "engine/nvforever/src/pipeline_disk_cache.rs"
      ],
      "activeAreaItems": [
        {
          "number": 8634,
          "title": "[Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8634",
          "status": "In review",
          "roadmap": "Next",
          "unblocks": 0
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8511,
          "title": "perf(shader,render): compose WESL outside the pipeline shader cache lock",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8511",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/vendor/bevy_render/src/render_resource/pipeline_cache.rs"
          ]
        }
      ]
    },
    {
      "number": 8544,
      "type": "PullRequest",
      "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T06:43:13Z",
      "updatedAt": "2026-12-17T16:08:51Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvforever/src/terrain_surface.rs"
      ],
      "matchedKeywords": [
        "shader",
        "terrain"
      ],
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvforever/src/terrain_surface.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvforever/src/mesh_blend_shader_tests.rs",
        "engine/nvforever/src/rtgi_volume/tests.rs"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/mesh_blend_shader_tests.rs",
            "engine/nvforever/src/rtgi_volume/tests.rs"
          ]
        },
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_bindings.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_bindings.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "docs/design/graphics-enhanced.md"
          ]
        }
      ]
    },
    {
      "number": 8640,
      "type": "PullRequest",
      "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "isDraft": true,
      "reviewDecision": null,
      "author": "TiredPoison",
      "createdAt": "2026-12-17T15:45:56Z",
      "updatedAt": "2026-12-17T15:45:59Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "crates/fnv-world/src/grass.rs",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/graphics.rs",
        "engine/nvforever/src/grass.rs",
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/grass_lod.rs",
        "engine/nvforever/src/lod.rs",
        "engine/nvforever/src/particles.rs",
        "engine/nvforever/src/plant_wind.wesl"
      ],
      "matchedKeywords": [
        "clouds",
        "grass",
        "rain",
        "weather"
      ],
      "changedFiles": [
        "crates/fnv-world/src/grass.rs",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/graphics.rs",
        "engine/nvforever/src/grass.rs",
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/grass_lod.rs",
        "engine/nvforever/src/lod.rs",
        "engine/nvforever/src/particles.rs",
        "engine/nvforever/src/plant_wind.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/rain_haze.wesl",
        "engine/nvforever/src/rain_streaks.wesl",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/tree.wesl",
        "engine/nvforever/src/tree_lod.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/wind_field.wesl",
        "engine/vendor/bevy_render/src/globals.rs",
        "engine/vendor/bevy_render/src/globals.wesl",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/weather-wind.md",
        "docs/settings-reference.md",
        "docs/spec-notes/grass.md",
        "engine/nvf-assets/src/model.rs",
        "engine/nvf-assets/src/model/geometry.rs",
        "engine/nvf-assets/src/model/plant.rs",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/script_draw.rs",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvf-shader-tests/tests/depth_invariance.rs",
        "engine/nvf-shader-tests/tests/rt_shadows_hook.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/mesh_terrain_blend.rs",
        "engine/nvforever/src/plant_lod.rs",
        "engine/nvforever/src/rain_cover.rs",
        "engine/nvforever/src/rain_haze.rs",
        "engine/nvforever/src/rain_streaks.rs",
        "engine/nvforever/src/rtgi_volume/tests.rs",
        "engine/nvforever/src/scope_view.rs",
        "engine/nvforever/src/settings.rs",
        "engine/nvforever/src/terminal_view.rs",
        "engine/nvforever/src/wind_field.rs",
        "engine/nvforever/src/world.rs",
        "engine/vendor/README.md",
        "tools/smoke/scenarios/23170-wind-field-usual.toml",
        "tools/smoke/scenarios/23180-wind-field-storm.toml"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8266,
          "title": "[Feature] Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
          "status": "Idea",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/grass.wesl",
            "engine/nvforever/src/tree.wesl",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/grass.wesl",
            "engine/nvforever/src/tree.wesl",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/graphics.rs",
            "engine/nvforever/src/sky.rs"
          ]
        },
        {
          "number": 6582,
          "title": "[Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6582",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/graphics.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/vendor/README.md"
          ]
        },
        {
          "number": 5841,
          "title": "[Bug] TTW Riverboat Landing: the smoke pillar's puffs are enormous (testsmokepillermesh01.nif, grow-fade from 0.08?) (player report, 0.9.0)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5841",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/particles.rs"
          ]
        }
      ]
    },
    {
      "number": 8620,
      "type": "PullRequest",
      "title": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "createdAt": "2026-12-17T12:07:21Z",
      "updatedAt": "2026-12-17T13:40:48Z",
      "labels": [],
      "suggestedArea": "Fog, air and volumetric light",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvforever/src/fog.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air.rs",
        "engine/nvforever/src/medium_air_grid.rs",
        "engine/nvforever/src/shafts.rs"
      ],
      "matchedKeywords": [
        "fog",
        "one medium",
        "weather"
      ],
      "changedFiles": [
        "engine/nvforever/src/fog.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air.rs",
        "engine/nvforever/src/medium_air_grid.rs",
        "engine/nvforever/src/shafts.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/aerial.rs",
        "engine/nvforever/src/fog_parity_tests.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs"
      ],
      "activeAreaItems": [
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 5
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 4
        },
        {
          "number": 6469,
          "title": "[Feature] One medium for the air: one description per frame of fog, haze and dust, read by the per-pixel fog, the froxel grid, the clouds and the sky (#3032 stage 5)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6469",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 3
        }
      ],
      "fileOverlaps": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 8453,
          "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        }
      ]
    },
    {
      "number": 8327,
      "type": "PullRequest",
      "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-16T05:42:21Z",
      "updatedAt": "2026-12-17T13:32:57Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl"
      ],
      "matchedKeywords": [],
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "Cargo.lock",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/Cargo.lock",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs",
        "engine/nvf-play/src/codemod_p2b.rs",
        "engine/nvf-play/src/codemod_p3c.rs",
        "engine/nvf-play/src/codemods.rs",
        "engine/nvf-play/src/control.rs",
        "engine/nvf-play/src/hud.rs",
        "engine/nvf-play/src/pipboy.rs",
        "engine/nvf-play/src/reticle.rs",
        "engine/nvf-play/src/tiles/draw.rs",
        "engine/nvf-play/src/weapon_wheel.rs"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs",
            "engine/nvf-play/src/codemod_p2b.rs"
          ]
        },
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ]
    },
    {
      "number": 8633,
      "type": "PullRequest",
      "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "isDraft": true,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T13:30:36Z",
      "updatedAt": "2026-12-17T13:30:36Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl"
      ],
      "matchedKeywords": [
        "weather"
      ],
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "Cargo.lock",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/assets/surface_weather.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/lib.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/script_host.rs",
        "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v03.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/src/surface_weather.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/codemods/README.md",
        "docs/codemods/surface-weather.md",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/Cargo.lock",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_bindings.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/assets/surface_weather.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/lib.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/script_host.rs",
            "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v03.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/src/surface_weather.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/codemods/README.md",
            "docs/codemods/surface-weather.md",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/assets/surface_weather.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/lib.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/script_host.rs",
            "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v03.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/src/surface_weather.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/codemods/README.md",
            "docs/codemods/surface-weather.md",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_bindings.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ]
    },
    {
      "number": 8632,
      "type": "PullRequest",
      "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "isDraft": true,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T13:29:31Z",
      "updatedAt": "2026-12-17T13:29:31Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl"
      ],
      "matchedKeywords": [],
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "Cargo.lock",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/assets/surface_weather.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/lib.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/script_host.rs",
        "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v03.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/src/surface_weather.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/codemods/README.md",
        "docs/codemods/surface-weather.md",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/Cargo.lock",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_bindings.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/assets/surface_weather.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/lib.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/script_host.rs",
            "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v03.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/src/surface_weather.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/codemods/README.md",
            "docs/codemods/surface-weather.md",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8631,
          "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/assets/surface_weather.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/lib.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/script_host.rs",
            "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v03.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/src/surface_weather.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/codemods/README.md",
            "docs/codemods/surface-weather.md",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_bindings.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ]
    },
    {
      "number": 8631,
      "type": "PullRequest",
      "title": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "isDraft": true,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T13:28:25Z",
      "updatedAt": "2026-12-17T13:28:25Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl"
      ],
      "matchedKeywords": [
        "weather"
      ],
      "changedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "Cargo.lock",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/assets/surface_weather.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/lib.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/script_host.rs",
        "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v03.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/src/surface_weather.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/codemods/README.md",
        "docs/codemods/surface-weather.md",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/Cargo.lock",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs",
        "engine/nvf-play/src/codemod_p2b.rs"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8632,
          "title": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/assets/surface_weather.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/lib.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/script_host.rs",
            "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v03.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/src/surface_weather.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/codemods/README.md",
            "docs/codemods/surface-weather.md",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8633,
          "title": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/assets/surface_weather.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/lib.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/script_host.rs",
            "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v03.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/src/surface_weather.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/codemods/README.md",
            "docs/codemods/surface-weather.md",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs"
          ]
        },
        {
          "number": 8327,
          "title": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "crates/fnv-codemod/Cargo.toml",
            "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
            "crates/fnv-codemod/assets/luau_host.wasm",
            "crates/fnv-codemod/assets/nvforever.d.luau",
            "crates/fnv-codemod/luau-host/src/api.rs",
            "crates/fnv-codemod/luau-host/src/api_v02.rs",
            "crates/fnv-codemod/luau-host/src/api_v03.rs",
            "crates/fnv-codemod/luau-host/src/api_v031.rs",
            "crates/fnv-codemod/luau-host/src/lib.rs",
            "crates/fnv-codemod/luau-host/src/payload.rs",
            "crates/fnv-codemod/src/capabilities.rs",
            "crates/fnv-codemod/src/phase2a.rs",
            "crates/fnv-codemod/src/phase2b.rs",
            "crates/fnv-codemod/src/phase2b1.rs",
            "crates/fnv-codemod/src/phase3c.rs",
            "crates/fnv-codemod/src/runtime.rs",
            "crates/fnv-codemod/src/runtime/bridge.rs",
            "crates/fnv-codemod/src/runtime/gameplay.rs",
            "crates/fnv-codemod/src/runtime/ownership.rs",
            "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
            "crates/fnv-codemod/src/runtime/v02.rs",
            "crates/fnv-codemod/src/runtime/v031.rs",
            "crates/fnv-codemod/src/runtime/v04.rs",
            "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
            "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
            "crates/fnv-game/src/functions/codemod.rs",
            "crates/nvforever-codemod/src/v031.rs",
            "crates/nvforever-codemod/src/v04.rs",
            "crates/nvforever-codemod/wit-v031/world.wit",
            "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
            "docs/design/code-mods-0.4.1.md",
            "docs/design/code-mods-render-extensions.md",
            "engine/nvf-assets/src/nif_material.rs",
            "engine/nvf-assets/src/nif_surface_blend.rs",
            "engine/nvf-play/src/aim_zoom.rs",
            "engine/nvf-play/src/bindings.rs",
            "engine/nvf-play/src/codemod_p2a.rs",
            "engine/nvf-play/src/codemod_p2b.rs"
          ]
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/terrain_pbr.wesl",
            "engine/nvf-assets/src/nif_material.rs"
          ]
        },
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl",
            "engine/nvf-assets/src/nif_surface_blend.rs"
          ]
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8551,
          "title": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        },
        {
          "number": 8641,
          "title": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvf-assets/src/nif_material.wesl"
          ]
        }
      ]
    },
    {
      "number": 8453,
      "type": "PullRequest",
      "title": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "isDraft": true,
      "reviewDecision": null,
      "author": "spooknik",
      "createdAt": "2026-12-16T23:12:45Z",
      "updatedAt": "2026-12-17T02:00:59Z",
      "labels": [],
      "suggestedArea": "Sky, clouds and weather",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs"
      ],
      "matchedKeywords": [
        "cloud",
        "clouds",
        "overcast",
        "volumetric",
        "weather"
      ],
      "changedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/reflection/clouds.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/sky.wesl",
        "engine/nvforever/src/sun_disc.wesl",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds.wesl",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "docs/spec-notes/current-weather-percent.md",
        "docs/spec-notes/quality-presets.md",
        "docs/spec-notes/world.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/dev_aids.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/settings.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs",
        "tools/smoke/scenarios/23020-cloud-height-steps.toml"
      ],
      "activeAreaItems": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 9
        },
        {
          "number": 5492,
          "title": "[Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5492",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 1
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 4727,
          "title": "Volumetric clouds: the deck sits about 290 m above wherever the game was loaded",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/4727",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 6874,
          "title": "[Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6874",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8368,
          "title": "[Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8368",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 8523,
          "title": "[Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8523",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": [
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8230,
          "title": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_ground_carve.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/cloud-ground-carve.md",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetype_march.wesl",
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_height.rs",
            "engine/nvforever/src/cloud_ibl.wesl",
            "engine/nvforever/src/cloud_shadow_field.wesl",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/emittance.rs",
            "engine/nvforever/src/grass_fire_fx.rs",
            "engine/nvforever/src/haze.rs",
            "engine/nvforever/src/medium_air_local.rs",
            "engine/nvforever/src/medium_trace.wesl",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/ripples.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/volumetric_clouds.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol.rs",
            "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
            "engine/nvforever/src/weather_fx.rs",
            "engine/nvforever/src/weather_preview.rs",
            "crates/nvf-launcher/src/display.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/design/code-mods-0.2.md",
            "docs/design/graphics-enhanced.md",
            "docs/design/volumetric-medium.md",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/cartographer_live_tests.rs",
            "engine/nvforever/src/codemod_visual.rs",
            "engine/nvforever/src/codemod_weather.rs",
            "engine/nvforever/src/distant_lights.rs",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs",
            "engine/nvforever/src/physical_aerial.rs",
            "engine/nvforever/src/sky_lighting_session_tests.rs",
            "engine/nvforever/src/tumble.rs",
            "engine/nvforever/src/wind_dust.rs"
          ]
        },
        {
          "number": 8640,
          "title": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
          "status": "Draft PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/cloud_archetypes.rs",
            "engine/nvforever/src/cloud_shadows.rs",
            "engine/nvforever/src/quality.rs",
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/tree.rs",
            "engine/nvforever/src/weather_fx.rs",
            "crates/nvf-settings-layout/src/lib.rs",
            "docs/settings-reference.md",
            "engine/nvf-play/src/settings_layout.rs",
            "engine/nvforever/src/codemod_weather.rs"
          ]
        },
        {
          "number": 8620,
          "title": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
          "status": "Ready PR",
          "untriaged": true,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/haze.rs",
            "docs/design/graphics-enhanced.md",
            "engine/nvforever/src/heat_haze.rs",
            "engine/nvforever/src/night_sky.rs"
          ]
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs",
            "engine/nvforever/src/sky.wesl"
          ]
        },
        {
          "number": 8266,
          "title": "[Feature] Texture streaming on by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
          "status": "Idea",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/quality.rs",
            "docs/settings-reference.md"
          ]
        },
        {
          "number": 5246,
          "title": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
          "status": "In review",
          "untriaged": false,
          "linkedInGraph": false,
          "sharedFiles": [
            "engine/nvforever/src/sky.rs"
          ]
        }
      ]
    },
    {
      "number": 8517,
      "type": "PullRequest",
      "title": "perf(shader,nvforever): raise composed WGSL budget to 256 MiB and gzip-compress saves",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8517",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T06:12:11Z",
      "updatedAt": "2026-12-17T16:08:49Z",
      "labels": [],
      "suggestedArea": "Materials and characters",
      "confidence": "high",
      "matchedFiles": [
        "engine/vendor/bevy_shader/src/nvf_composed.rs"
      ],
      "matchedKeywords": [
        "shader"
      ],
      "changedFiles": [
        "engine/vendor/bevy_shader/src/nvf_composed.rs",
        "engine/nvforever/src/pipeline_disk_cache.rs"
      ],
      "activeAreaItems": [
        {
          "number": 8634,
          "title": "[Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8634",
          "status": "In review",
          "roadmap": "Next",
          "unblocks": 0
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8639,
      "type": "PullRequest",
      "title": "fix(ui): return live omitted alpha/brightness/visible defaults for <image> tiles",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8639",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T14:52:46Z",
      "updatedAt": "2026-12-17T15:46:48Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "crates/fnv-ui/src/tree.rs"
      ],
      "matchedKeywords": [],
      "changedFiles": [
        "crates/fnv-ui/src/tree.rs",
        "crates/fnv-ui/src/tests.rs",
        "docs/spec-notes/menu-xml.md",
        "tools/capture/nvse/catalogs/image_omitted_trait_defaults.json"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8234,
      "type": "PullRequest",
      "title": "Seamless doors: fade in/out and the door opening a little (Door transition row)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8234",
      "isDraft": false,
      "reviewDecision": null,
      "author": "abilliontokens",
      "createdAt": "2026-12-15T11:49:55Z",
      "updatedAt": "2026-12-17T03:42:48Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvforever/src/imposters.rs"
      ],
      "matchedKeywords": [],
      "changedFiles": [
        "engine/nvforever/src/imposters.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/seamless-doors.md",
        "docs/settings-reference.md",
        "docs/spec-notes/doors.md",
        "docs/status.md",
        "engine/nvf-assets/src/model.rs",
        "engine/nvf-play/src/seamless.rs",
        "engine/nvf-play/src/seamless/fade.rs",
        "engine/nvf-play/src/seamless/stage.rs",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvf-play/src/test_aid.rs",
        "engine/nvforever/src/destroyed.rs",
        "engine/nvforever/src/distant_objects.rs",
        "engine/nvforever/src/doors.rs",
        "engine/nvforever/src/full_detail.rs",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/world.rs",
        "tools/smoke/scenarios/23150-seamless-door-fade.toml",
        "tools/smoke/scenarios/23160-seamless-door-ajar.toml"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8440,
      "type": "PullRequest",
      "title": "Display: add a 40 fps frame-rate limit choice",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8440",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jakecelentano",
      "createdAt": "2026-12-16T19:10:02Z",
      "updatedAt": "2026-12-16T22:27:12Z",
      "labels": [],
      "suggestedArea": "Performance and memory",
      "confidence": "high",
      "matchedFiles": [
        "engine/nvforever/src/frame_pace.rs"
      ],
      "matchedKeywords": [
        "fps"
      ],
      "changedFiles": [
        "engine/nvforever/src/frame_pace.rs",
        "crates/nvf-launcher/src/display.rs",
        "docs/design/android-performance.md",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/mobile_performance.rs",
        "engine/nvforever/src/settings.rs"
      ],
      "activeAreaItems": [],
      "fileOverlaps": []
    },
    {
      "number": 7406,
      "type": "PullRequest",
      "title": "Launcher: add Phase 4 skin geometry foundation and expand custom themes design doc (#6949)",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/7406",
      "isDraft": true,
      "reviewDecision": null,
      "author": "MrWomp",
      "createdAt": "2026-12-11T16:27:50Z",
      "updatedAt": "2026-12-17T16:49:57Z",
      "labels": [],
      "suggestedArea": "Materials and characters",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "skin"
      ],
      "changedFiles": [
        "crates/nvf-launcher/src/lib.rs",
        "crates/nvf-launcher/src/skin_geometry.rs",
        "docs/design/launcher-custom-themes.md"
      ],
      "activeAreaItems": [
        {
          "number": 8634,
          "title": "[Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8634",
          "status": "In review",
          "roadmap": "Next",
          "unblocks": 0
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8542,
      "type": "PullRequest",
      "title": "perf(nvforever): flush pipeline caches on exit and prewarm distance-dithered meshes",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8542",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T06:38:02Z",
      "updatedAt": "2026-12-17T16:43:19Z",
      "labels": [],
      "suggestedArea": "Performance and memory",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "pipeline"
      ],
      "changedFiles": [
        "engine/nvforever/src/pipeline_disk_cache.rs",
        "engine/nvforever/src/pipeline_prewarm.rs"
      ],
      "activeAreaItems": [],
      "fileOverlaps": []
    },
    {
      "number": 8494,
      "type": "PullRequest",
      "title": "perf(nvforever): drive mesh terrain blend updates from material events",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8494",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T04:09:12Z",
      "updatedAt": "2026-12-17T09:06:34Z",
      "labels": [],
      "suggestedArea": "Terrain",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "material",
        "terrain"
      ],
      "changedFiles": [
        "engine/nvforever/src/mesh_terrain_blend.rs"
      ],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8439,
      "type": "PullRequest",
      "title": "Reuse the outdoor aerial LUT when returning through seamless doors",
      "url": "https://github.com/LootJunkieAzza/NVForever/pull/8439",
      "isDraft": false,
      "reviewDecision": null,
      "author": "lucas-tei",
      "createdAt": "2026-12-16T18:45:05Z",
      "updatedAt": "2026-12-16T22:27:11Z",
      "labels": [],
      "suggestedArea": "Fog, air and volumetric light",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "aerial"
      ],
      "changedFiles": [
        "docs/design/seamless-doors.md",
        "engine/nvforever/src/main.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/world.rs",
        "tools/smoke/scenarios/23160-seamless-door-prewarm-off.toml"
      ],
      "activeAreaItems": [
        {
          "number": 8396,
          "title": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 5
        },
        {
          "number": 8397,
          "title": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 4
        },
        {
          "number": 6469,
          "title": "[Feature] One medium for the air: one description per frame of fog, haze and dust, read by the per-pixel fog, the froxel grid, the clouds and the sky (#3032 stage 5)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6469",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 3
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8643,
      "type": "Issue",
      "title": "[Feature] Full built-in LOD generation (all terrain levels, texture-aware cache, and object LOD) to remove the need for xLODGen/FNVLODGen",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8643",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "createdAt": "2026-12-17T16:45:46Z",
      "updatedAt": "2026-12-17T16:45:46Z",
      "labels": [],
      "linkedPrs": [],
      "suggestedArea": "Terrain",
      "confidence": "high",
      "matchedFiles": [],
      "matchedKeywords": [
        "lod",
        "terrain",
        "texture"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8605,
      "type": "Issue",
      "title": "[Feature] Rain from its clouds: drops lean with the wind and stop at roofs, and distant rain shows under the cloud base",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8605",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "createdAt": "2026-12-17T10:47:12Z",
      "updatedAt": "2026-12-17T15:46:20Z",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Sky, clouds and weather",
      "confidence": "high",
      "matchedFiles": [],
      "matchedKeywords": [
        "cloud",
        "clouds",
        "rain"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 9
        },
        {
          "number": 5492,
          "title": "[Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5492",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 1
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 4727,
          "title": "Volumetric clouds: the deck sits about 290 m above wherever the game was loaded",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/4727",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 6874,
          "title": "[Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6874",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8368,
          "title": "[Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8368",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 8523,
          "title": "[Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8523",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8603,
      "type": "Issue",
      "title": "[Feature] One wind for grass, trees and clouds: gusts from the weather record that travel across the land",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8603",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "createdAt": "2026-12-17T10:47:08Z",
      "updatedAt": "2026-12-17T15:46:18Z",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Sky, clouds and weather",
      "confidence": "high",
      "matchedFiles": [],
      "matchedKeywords": [
        "clouds",
        "grass",
        "weather"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 9
        },
        {
          "number": 5492,
          "title": "[Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5492",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 1
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 4727,
          "title": "Volumetric clouds: the deck sits about 290 m above wherever the game was loaded",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/4727",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 6874,
          "title": "[Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6874",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8368,
          "title": "[Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8368",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 8523,
          "title": "[Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8523",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8628,
      "type": "Issue",
      "title": "[Feature] Advanced weather: one setting for wind, plants, rain and storms that move together",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8628",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "createdAt": "2026-12-17T13:25:18Z",
      "updatedAt": "2026-12-17T15:45:58Z",
      "labels": [],
      "linkedPrs": [],
      "suggestedArea": "Sky, clouds and weather",
      "confidence": "high",
      "matchedFiles": [],
      "matchedKeywords": [
        "rain",
        "weather"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 9
        },
        {
          "number": 5492,
          "title": "[Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5492",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 1
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 4727,
          "title": "Volumetric clouds: the deck sits about 290 m above wherever the game was loaded",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/4727",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 6874,
          "title": "[Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6874",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8368,
          "title": "[Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8368",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 8523,
          "title": "[Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8523",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8619,
      "type": "Issue",
      "title": "[Bug] DLSS Frame Generation on but generating no frames after the window's swapchain was re-made at the start (RTX 5060, 4K) (0.10.0 log audit)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8619",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "createdAt": "2026-12-17T11:28:16Z",
      "updatedAt": "2026-12-17T11:28:16Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Upscaling and anti-aliasing",
      "confidence": "high",
      "matchedFiles": [],
      "matchedKeywords": [
        "dlss",
        "frame generation",
        "rtx"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 2414,
          "title": "[Feature] Upscaler: a simple bilinear choice for low-end GPUs (render at a lower resolution, no motion vectors), off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/2414",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 5026,
          "title": "feat(android): switch performance presets to SGSR 2 and add 33% Ultra Performance scale",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/5026",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 6582,
          "title": "[Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6582",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 7298,
          "title": "[Crash] 2x multisampling: the memory-budget shed steps 4x -> 2x, and 2x is a sample count wgpu does not guarantee, so creating the view's colour and depth targets fails validation and the game stops",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7298",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 5015,
          "title": "[Feature] Support opt-in Apex Neural Rendering (ANR) frame generation via DLSS-style user download",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5015",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 5017,
          "title": "[Feature] Switch Android performance presets to SGSR 2 and add 33% Ultra Performance render scale",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5017",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8601,
      "type": "Issue",
      "title": "[Bug] Deferred present causes periodic ~35–46 ms frametime spikes when GPU-bound under VSync (FifoRelaxed)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8601",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "createdAt": "2026-12-17T10:33:16Z",
      "updatedAt": "2026-12-17T11:07:15Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Performance and memory",
      "confidence": "high",
      "matchedFiles": [],
      "matchedKeywords": [
        "frametime",
        "gpu",
        "vsync"
      ],
      "changedFiles": [],
      "activeAreaItems": [],
      "fileOverlaps": []
    },
    {
      "number": 8543,
      "type": "Issue",
      "title": "[Feature] Move mesh terrain blend scalars into the blend material buffer instead of shader defs",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8543",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T06:42:13Z",
      "updatedAt": "2026-12-17T08:21:28Z",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "linkedPrs": [
        {
          "number": 8544,
          "title": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
          "state": "OPEN",
          "isDraft": false
        }
      ],
      "suggestedArea": "Materials and characters",
      "confidence": "high",
      "matchedFiles": [],
      "matchedKeywords": [
        "material",
        "shader",
        "terrain"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8634,
          "title": "[Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8634",
          "status": "In review",
          "roadmap": "Next",
          "unblocks": 0
        },
        {
          "number": 8395,
          "title": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8630,
      "type": "Issue",
      "title": "[Feature] Thunderstorms that feel violent: driving rain, stronger wind, closed-in distance, more lightning",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8630",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "createdAt": "2026-12-17T13:25:21Z",
      "updatedAt": "2026-12-17T15:46:22Z",
      "labels": [],
      "linkedPrs": [],
      "suggestedArea": "Sky, clouds and weather",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "rain"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 9
        },
        {
          "number": 5492,
          "title": "[Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5492",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 1
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 4727,
          "title": "Volumetric clouds: the deck sits about 290 m above wherever the game was loaded",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/4727",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 6874,
          "title": "[Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6874",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8368,
          "title": "[Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8368",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 8523,
          "title": "[Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8523",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8604,
      "type": "Issue",
      "title": "[Feature] Grass by distance: reduced far plants and steady thinning on the instanced path, installed assets only",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8604",
      "isDraft": false,
      "reviewDecision": null,
      "author": "TiredPoison",
      "createdAt": "2026-12-17T10:47:10Z",
      "updatedAt": "2026-12-17T15:46:19Z",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Terrain",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "grass"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 5682,
          "title": "[Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5682",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8592,
      "type": "Issue",
      "title": "[Bug] Huge stutters that come and go, in menus and in play, on an RTX 4070 (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8592",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "createdAt": "2026-12-17T09:34:00Z",
      "updatedAt": "2026-12-17T14:59:01Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Bounce light and ray tracing",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "rtx"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8535,
          "title": "[Feature] Ambient occlusion and bounce light: prepare the shared depth once",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8535",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 2
        },
        {
          "number": 8069,
          "title": "[Crash] Bounce light: graphics device lost about 20 s into a room on a Radeon 780M (driver 26.11.2), with #7985 in the build",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8069",
          "status": "In progress",
          "roadmap": "Next",
          "unblocks": 1
        },
        {
          "number": 7082,
          "title": "[Feature] Ray-traced bounce light: settle the look (contrast curve, the combined local look, lights split among lamps) after the stack lands",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7082",
          "status": "In progress",
          "roadmap": "Next",
          "unblocks": 0
        },
        {
          "number": 7647,
          "title": "[Feature] Outdoor bounce light: opaque and alpha-tested glowing signs are not light sources (Freeside at night shows no change with the rows on)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7647",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8065,
          "title": "[Feature] Ray-traced bounce light: things in the data that should light their surroundings and do not (an inventory, and the first two slices)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8065",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8527,
          "title": "Smoke: rt-bounce-light-row judges a first start's kernel build time and fails when the driver's shader cache is cold",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8527",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 8536,
          "title": "[Feature] Try computing ambient occlusion and bounce light in one half-resolution march",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8536",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8623,
      "type": "Issue",
      "title": "[Feature] Code Mods: opt-in local surface weather, storm fronts, and Luau controls",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8623",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T12:27:18Z",
      "updatedAt": "2026-12-17T13:31:41Z",
      "labels": [],
      "linkedPrs": [],
      "suggestedArea": "Sky, clouds and weather",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "weather"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8079,
          "title": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 9
        },
        {
          "number": 5492,
          "title": "[Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5492",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 1
        },
        {
          "number": 8221,
          "title": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 4727,
          "title": "Volumetric clouds: the deck sits about 290 m above wherever the game was loaded",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/4727",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 6874,
          "title": "[Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6874",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8368,
          "title": "[Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8368",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 8523,
          "title": "[Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8523",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8616,
      "type": "Issue",
      "title": "[Bug] Bug reports sent with HDR output on carry no screenshot (the form cannot read an fp16 window image) (0.10.0 log audit)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8616",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "createdAt": "2026-12-17T11:27:26Z",
      "updatedAt": "2026-12-17T11:27:26Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Colour, HDR and post",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "hdr"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 8538,
          "title": "[Feature] Combine the final full-screen passes that only read their own pixel",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/8538",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8615,
      "type": "Issue",
      "title": "[Bug] Settings: the FSR library row's choice is cut off (\"Game folder (downloaded SDK (checked when used))\" is 1.7x the row) (0.10.0 log audit)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8615",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "createdAt": "2026-12-17T11:27:14Z",
      "updatedAt": "2026-12-17T11:27:14Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Upscaling and anti-aliasing",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "fsr"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 2414,
          "title": "[Feature] Upscaler: a simple bilinear choice for low-end GPUs (render at a lower resolution, no motion vectors), off by default",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/2414",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 5026,
          "title": "feat(android): switch performance presets to SGSR 2 and add 33% Ultra Performance scale",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/5026",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 6582,
          "title": "[Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6582",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 7096,
          "title": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 7298,
          "title": "[Crash] 2x multisampling: the memory-budget shed steps 4x -> 2x, and 2x is a sample count wgpu does not guarantee, so creating the view's colour and depth targets fails validation and the game stops",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/7298",
          "status": "In review",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 5015,
          "title": "[Feature] Support opt-in Apex Neural Rendering (ANR) frame generation via DLSS-style user download",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5015",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        },
        {
          "number": 5017,
          "title": "[Feature] Switch Android performance presets to SGSR 2 and add 33% Ultra Performance render scale",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/5017",
          "status": "In progress",
          "roadmap": "Not on it",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8610,
      "type": "Issue",
      "title": "[Bug] Streamline's per-frame 'Exceeded VRAM budget' warning floods the log (11,329 lines, two thirds of one run's log) (0.10.0 log audit)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8610",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "createdAt": "2026-12-17T11:21:17Z",
      "updatedAt": "2026-12-17T11:21:17Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Performance and memory",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "vram"
      ],
      "changedFiles": [],
      "activeAreaItems": [],
      "fileOverlaps": []
    },
    {
      "number": 8607,
      "type": "Issue",
      "title": "[Bug] AMD RX 7000/9000: the GPU is lost seconds after Blend Meshes Into Ground first blends the Goodsprings ground, and the game stops (0.10.0 log audit)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8607",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "createdAt": "2026-12-17T11:21:13Z",
      "updatedAt": "2026-12-17T11:21:13Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Performance and memory",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "gpu"
      ],
      "changedFiles": [],
      "activeAreaItems": [],
      "fileOverlaps": []
    },
    {
      "number": 8602,
      "type": "Issue",
      "title": "[Feature] Launcher Profiler channel: Tracy-enabled build of main with benchmark & save capture",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8602",
      "isDraft": false,
      "reviewDecision": null,
      "author": "spooknik",
      "createdAt": "2026-12-17T10:42:54Z",
      "updatedAt": "2026-12-17T11:07:18Z",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Settings and presets",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "benchmark"
      ],
      "changedFiles": [],
      "activeAreaItems": [],
      "fileOverlaps": []
    },
    {
      "number": 8583,
      "type": "Issue",
      "title": "[Bug] Beer bottles glow in dark rooms: blended window-flagged props add their reflection unscaled by light (player report)",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8583",
      "isDraft": false,
      "reviewDecision": null,
      "author": "LootJunkieAzza",
      "createdAt": "2026-12-17T08:26:18Z",
      "updatedAt": "2026-12-17T08:26:18Z",
      "labels": [
        {
          "name": "bug",
          "color": "d73a4a"
        },
        {
          "name": "player-report",
          "color": "C5DEF5"
        }
      ],
      "linkedPrs": [],
      "suggestedArea": "Reflections and environment light",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "reflection"
      ],
      "changedFiles": [],
      "activeAreaItems": [
        {
          "number": 6467,
          "title": "[Feature] One environment light: one module owns each view's cube (sky light, authored reflections, the scene cube), then room projection and fills off the main thread",
          "url": "https://github.com/LootJunkieAzza/NVForever/issues/6467",
          "status": "In review",
          "roadmap": "Now",
          "unblocks": 0
        },
        {
          "number": 8377,
          "title": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
          "status": "In progress",
          "roadmap": "Now",
          "unblocks": 0
        }
      ],
      "fileOverlaps": []
    },
    {
      "number": 8549,
      "type": "Issue",
      "title": "[Feature] Expand startup pipeline manifest replay cap to 4096 and balance replay pool threads",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8549",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T07:01:47Z",
      "updatedAt": "2026-12-17T08:21:29Z",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "linkedPrs": [
        {
          "number": 8550,
          "title": "perf(render,nvforever): expand startup pipeline replay cap and balance list pool workers",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8550",
          "state": "OPEN",
          "isDraft": false
        }
      ],
      "suggestedArea": "Performance and memory",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "pipeline"
      ],
      "changedFiles": [],
      "activeAreaItems": [],
      "fileOverlaps": []
    },
    {
      "number": 8540,
      "type": "Issue",
      "title": "[Feature] Flush pipeline caches on graceful exit, include build commit identity, and prewarm distance-dithered meshes",
      "url": "https://github.com/LootJunkieAzza/NVForever/issues/8540",
      "isDraft": false,
      "reviewDecision": null,
      "author": "jojokengly",
      "createdAt": "2026-12-17T06:36:57Z",
      "updatedAt": "2026-12-17T08:21:26Z",
      "labels": [
        {
          "name": "enhancement",
          "color": "a2eeef"
        },
        {
          "name": "performance",
          "color": "30469a"
        }
      ],
      "linkedPrs": [
        {
          "number": 8542,
          "title": "perf(nvforever): flush pipeline caches on exit and prewarm distance-dithered meshes",
          "url": "https://github.com/LootJunkieAzza/NVForever/pull/8542",
          "state": "OPEN",
          "isDraft": false
        }
      ],
      "suggestedArea": "Performance and memory",
      "confidence": "medium",
      "matchedFiles": [],
      "matchedKeywords": [
        "pipeline"
      ],
      "changedFiles": [],
      "activeAreaItems": [],
      "fileOverlaps": []
    }
  ],
  "fileOverlapPairs": [
    {
      "a": 8633,
      "aTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/assets/surface_weather.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/lib.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/script_host.rs",
        "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v03.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/src/surface_weather.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/codemods/README.md",
        "docs/codemods/surface-weather.md",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs"
      ]
    },
    {
      "a": 8632,
      "aTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/assets/surface_weather.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/lib.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/script_host.rs",
        "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v03.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/src/surface_weather.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/codemods/README.md",
        "docs/codemods/surface-weather.md",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs"
      ]
    },
    {
      "a": 8633,
      "aTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/assets/surface_weather.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/lib.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/script_host.rs",
        "crates/fnv-codemod/src/runtime/surface_weather_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v03.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/src/surface_weather.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/codemods/README.md",
        "docs/codemods/surface-weather.md",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs"
      ]
    },
    {
      "a": 8327,
      "aTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs",
        "engine/nvf-play/src/codemod_p2b.rs"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8230,
      "bTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8230,
      "aTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8327,
      "aTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs"
      ]
    },
    {
      "a": 8327,
      "aTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8633,
      "bTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "crates/fnv-codemod/Cargo.toml",
        "crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md",
        "crates/fnv-codemod/assets/luau_host.wasm",
        "crates/fnv-codemod/assets/nvforever.d.luau",
        "crates/fnv-codemod/luau-host/src/api.rs",
        "crates/fnv-codemod/luau-host/src/api_v02.rs",
        "crates/fnv-codemod/luau-host/src/api_v03.rs",
        "crates/fnv-codemod/luau-host/src/api_v031.rs",
        "crates/fnv-codemod/luau-host/src/lib.rs",
        "crates/fnv-codemod/luau-host/src/payload.rs",
        "crates/fnv-codemod/src/capabilities.rs",
        "crates/fnv-codemod/src/phase2a.rs",
        "crates/fnv-codemod/src/phase2b.rs",
        "crates/fnv-codemod/src/phase2b1.rs",
        "crates/fnv-codemod/src/phase3c.rs",
        "crates/fnv-codemod/src/runtime.rs",
        "crates/fnv-codemod/src/runtime/bridge.rs",
        "crates/fnv-codemod/src/runtime/gameplay.rs",
        "crates/fnv-codemod/src/runtime/ownership.rs",
        "crates/fnv-codemod/src/runtime/phase3c_tests.rs",
        "crates/fnv-codemod/src/runtime/v02.rs",
        "crates/fnv-codemod/src/runtime/v031.rs",
        "crates/fnv-codemod/src/runtime/v04.rs",
        "crates/fnv-codemod/tests/fixtures/motion-bench/motion_bench.wasm",
        "crates/fnv-codemod/tests/fixtures/rust-sdk-v04-m1/m1_fixture.wasm",
        "crates/fnv-game/src/functions/codemod.rs",
        "crates/nvforever-codemod/src/v031.rs",
        "crates/nvforever-codemod/src/v04.rs",
        "crates/nvforever-codemod/wit-v031/world.wit",
        "crates/nvforever-codemod/wit-v04/deps/api-0.3.1/world.wit",
        "docs/design/code-mods-0.4.1.md",
        "docs/design/code-mods-render-extensions.md",
        "engine/nvf-assets/src/nif_material.rs",
        "engine/nvf-assets/src/nif_surface_blend.rs",
        "engine/nvf-play/src/aim_zoom.rs",
        "engine/nvf-play/src/bindings.rs",
        "engine/nvf-play/src/codemod_p2a.rs"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8221,
      "bTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8230,
      "bTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8221,
      "bTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8230,
      "bTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8079,
      "aTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8230,
      "bTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8079,
      "aTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8079,
      "bTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8551,
      "bTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/reflection_cube.rs",
        "engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs",
        "engine/nvforever/src/env_light_log.rs",
        "engine/nvforever/src/lights.rs",
        "engine/nvforever/src/physical_ibl.rs",
        "engine/nvforever/src/reflection_sky.rs",
        "docs/design/graphics-enhanced.md",
        "docs/design/tonemapping-presets.md",
        "engine/nvf-assets/src/pbr_field/reflect.rs",
        "engine/nvf-assets/src/reflection_cube/tests.rs",
        "engine/nvforever/src/environment_light.rs",
        "engine/nvforever/src/environment_light/tests.rs",
        "engine/nvforever/src/reflection_sky/room_probes.rs",
        "engine/nvforever/src/reflection_sky/tests.rs",
        "engine/nvforever/src/scene_cube.rs"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8641,
      "bTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/surface_buffer.wesl",
        "engine/nvforever/src/codemod_pbr.wesl",
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/surface_buffer_count.wesl",
        "engine/nvforever/src/surface_buffer_view.wesl",
        "engine/nvforever/src/terrain.wesl",
        "engine/nvforever/src/tree.wesl",
        "engine/vendor/bevy_pbr/src/render/pbr.wesl",
        "docs/design/graphics-enhanced.md",
        "engine/nvf-shader-tests/tests/surface_buffer.rs",
        "engine/nvforever/src/surface_buffer.rs",
        "engine/nvforever/src/surface_buffer/view.rs",
        "engine/vendor/README.md"
      ]
    },
    {
      "a": 8079,
      "aTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/weather_fx.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/codemod_weather.rs"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/weather_fx.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/codemod_weather.rs"
      ]
    },
    {
      "a": 8230,
      "aTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/weather_fx.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/codemod_weather.rs"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/weather_fx.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/codemod_weather.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/weather_fx.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/codemod_weather.rs"
      ]
    },
    {
      "a": 8640,
      "aTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/weather_fx.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/codemod_weather.rs"
      ]
    },
    {
      "a": 8079,
      "aTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8620,
      "bTitle": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/haze.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8620,
      "bTitle": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/haze.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs"
      ]
    },
    {
      "a": 8230,
      "aTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8620,
      "bTitle": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/haze.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8544,
      "bTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/mesh_blend_shader_tests.rs",
        "engine/nvforever/src/rtgi_volume/tests.rs"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8620,
      "bTitle": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/haze.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8620,
      "bTitle": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/haze.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs"
      ]
    },
    {
      "a": 8620,
      "aTitle": "[Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8620",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/haze.rs",
        "docs/design/graphics-enhanced.md",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs"
      ]
    },
    {
      "a": 8266,
      "aTitle": "[Feature] Texture streaming on by default",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "aStatus": "Idea",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/settings-reference.md",
        "engine/vendor/README.md"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8327,
      "bTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "engine/nvf-assets/src/nif_material.rs"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "engine/nvf-assets/src/nif_material.rs"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "engine/nvf-assets/src/nif_material.rs"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8633,
      "bTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/terrain_pbr.wesl",
        "engine/nvf-assets/src/nif_material.rs"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8641,
      "bTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md",
        "engine/vendor/README.md"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8641,
      "bTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md",
        "engine/vendor/README.md"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 7096,
      "bTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs",
        "engine/nvf-shader-tests/tests/support/mod.rs",
        "engine/nvforever/src/atmo_luts.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 7096,
      "bTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs",
        "engine/nvf-shader-tests/tests/support/mod.rs",
        "engine/nvforever/src/atmo_luts.rs"
      ]
    },
    {
      "a": 8544,
      "aTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvf-assets/src/nif_surface_blend.rs"
      ]
    },
    {
      "a": 8544,
      "aTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8633,
      "bTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_bindings.wesl",
        "engine/nvf-assets/src/nif_surface_blend.rs"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/tree.wesl",
        "engine/vendor/README.md"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/grass.wesl",
        "engine/nvforever/src/tree.wesl",
        "engine/vendor/README.md"
      ]
    },
    {
      "a": 5246,
      "aTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/graphics.rs",
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 6582,
      "aTitle": "[Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/6582",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/graphics.rs",
        "docs/settings-reference.md"
      ]
    },
    {
      "a": 7096,
      "aTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/sky.wesl"
      ]
    },
    {
      "a": 7096,
      "aTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs",
        "engine/vendor/README.md"
      ]
    },
    {
      "a": 8079,
      "aTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8266,
      "bTitle": "[Feature] Texture streaming on by default",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "bStatus": "Idea",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/settings-reference.md"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8266,
      "bTitle": "[Feature] Texture streaming on by default",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "bStatus": "Idea",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/settings-reference.md"
      ]
    },
    {
      "a": 8266,
      "aTitle": "[Feature] Texture streaming on by default",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "aStatus": "Idea",
      "aUntriaged": false,
      "b": 8230,
      "bTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/settings-reference.md"
      ]
    },
    {
      "a": 8266,
      "aTitle": "[Feature] Texture streaming on by default",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "aStatus": "Idea",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/settings-reference.md"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8395,
      "bTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "bStatus": "In progress",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8544,
      "bTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8641,
      "bTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8641,
      "bTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8395,
      "aTitle": "NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8395",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8551,
      "bTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8266,
      "bTitle": "[Feature] Texture streaming on by default",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "bStatus": "Idea",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/settings-reference.md"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8266,
      "bTitle": "[Feature] Texture streaming on by default",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8266",
      "bStatus": "Idea",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/quality.rs",
        "docs/settings-reference.md"
      ]
    },
    {
      "a": 8544,
      "aTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8327,
      "bTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_blend.rs"
      ]
    },
    {
      "a": 8544,
      "aTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "engine/nvf-assets/src/nif_surface_blend.rs"
      ]
    },
    {
      "a": 8551,
      "aTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8544,
      "bTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8544,
      "bTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8544,
      "bTitle": "perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8544",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8551,
      "bTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8551,
      "bTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl",
        "docs/design/graphics-enhanced.md"
      ]
    },
    {
      "a": 5246,
      "aTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 6582,
      "bTitle": "[Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/6582",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/graphics.rs"
      ]
    },
    {
      "a": 5246,
      "aTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 7096,
      "bTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 5246,
      "aTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8230,
      "bTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 5246,
      "aTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8453,
      "bTitle": "[Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8453",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 5841,
      "aTitle": "[Bug] TTW Riverboat Landing: the smoke pillar's puffs are enormous (testsmokepillermesh01.nif, grow-fade from 0.08?) (player report, 0.9.0)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5841",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8640,
      "bTitle": "Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8640",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/particles.rs"
      ]
    },
    {
      "a": 7096,
      "aTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8230,
      "bTitle": "Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8230",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 8079,
      "aTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 5246,
      "bTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 8079,
      "aTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 7096,
      "bTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 5246,
      "bTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 8221,
      "aTitle": "[Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/issues/8221",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 7096,
      "bTitle": "[Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/7096",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8327,
      "bTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8377,
      "aTitle": "[Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8377",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8633,
      "bTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 5246,
      "bTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 5246,
      "bTitle": "Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/issues/5246",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvforever/src/sky.rs"
      ]
    },
    {
      "a": 8511,
      "aTitle": "perf(shader,render): compose WESL outside the pipeline shader cache lock",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8511",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8550,
      "bTitle": "perf(render,nvforever): expand startup pipeline replay cap and balance list pool workers",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8550",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/vendor/bevy_render/src/render_resource/pipeline_cache.rs"
      ]
    },
    {
      "a": 8551,
      "aTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8327,
      "bTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8551,
      "aTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8551,
      "aTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8551,
      "aTitle": "[Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8551",
      "aStatus": "Draft PR",
      "aUntriaged": true,
      "b": 8633,
      "bTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8327,
      "bTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8327,
      "bTitle": "codemods: owned camera feeds, first-person mounts, routed input and world presentation",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8327",
      "bStatus": "Ready PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8631,
      "bTitle": "codemods: add opt-in transactional surface-weather host API and Luau bridge",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8631",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8632,
      "bTitle": "render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8632",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "In review",
      "aUntriaged": false,
      "b": 8633,
      "bTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8641,
      "aTitle": "Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8641",
      "aStatus": "Ready PR",
      "aUntriaged": true,
      "b": 8633,
      "bTitle": "nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8633",
      "bStatus": "Draft PR",
      "bUntriaged": true,
      "linkedInGraph": false,
      "sharedFiles": [
        "engine/nvf-assets/src/nif_material.wesl"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8396,
      "bTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "bStatus": "In progress",
      "bUntriaged": false,
      "linkedInGraph": true,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_ground_carve.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/physical_aerial.wesl",
        "engine/nvforever/src/physical_aerial/medium.rs",
        "engine/nvforever/src/physical_aerial_lut.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/cloud-ground-carve.md",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvf-shader-tests/tests/physical_pbr.rs",
        "engine/nvf-shader-tests/tests/support/mod.rs",
        "engine/nvforever/src/atmo_luts.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8396,
      "aTitle": "[Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8396",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8079,
      "bTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": true,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    },
    {
      "a": 8397,
      "aTitle": "[Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)",
      "aUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8397",
      "aStatus": "In progress",
      "aUntriaged": false,
      "b": 8079,
      "bTitle": "Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread",
      "bUrl": "https://github.com/LootJunkieAzza/NVForever/pull/8079",
      "bStatus": "In review",
      "bUntriaged": false,
      "linkedInGraph": true,
      "sharedFiles": [
        "engine/nvforever/src/cloud_archetype_march.wesl",
        "engine/nvforever/src/cloud_archetypes.rs",
        "engine/nvforever/src/cloud_height.rs",
        "engine/nvforever/src/cloud_ibl.wesl",
        "engine/nvforever/src/cloud_shadow_field.wesl",
        "engine/nvforever/src/cloud_shadows.rs",
        "engine/nvforever/src/emittance.rs",
        "engine/nvforever/src/grass_fire_fx.rs",
        "engine/nvforever/src/haze.rs",
        "engine/nvforever/src/medium_air_local.rs",
        "engine/nvforever/src/medium_trace.wesl",
        "engine/nvforever/src/quality.rs",
        "engine/nvforever/src/ripples.rs",
        "engine/nvforever/src/sky.rs",
        "engine/nvforever/src/tree.rs",
        "engine/nvforever/src/volumetric_clouds.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol.rs",
        "engine/nvforever/src/volumetric_clouds_lightvol_tests.rs",
        "engine/nvforever/src/weather_fx.rs",
        "engine/nvforever/src/weather_preview.rs",
        "crates/nvf-launcher/src/display.rs",
        "crates/nvf-settings-layout/src/lib.rs",
        "docs/design/code-mods-0.2.md",
        "docs/design/graphics-enhanced.md",
        "docs/design/volumetric-medium.md",
        "docs/settings-reference.md",
        "engine/nvf-play/src/settings_layout.rs",
        "engine/nvforever/src/cartographer_live_tests.rs",
        "engine/nvforever/src/codemod_visual.rs",
        "engine/nvforever/src/codemod_weather.rs",
        "engine/nvforever/src/distant_lights.rs",
        "engine/nvforever/src/heat_haze.rs",
        "engine/nvforever/src/night_sky.rs",
        "engine/nvforever/src/physical_aerial.rs",
        "engine/nvforever/src/sky_lighting_session_tests.rs",
        "engine/nvforever/src/tumble.rs",
        "engine/nvforever/src/wind_dust.rs"
      ]
    }
  ]
};
