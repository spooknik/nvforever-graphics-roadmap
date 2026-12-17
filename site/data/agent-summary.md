# NVForever Graphics Roadmap — Agent Digest

- **Synced:** `2026-12-17T17:16:02Z` from `https://github.com/users/LootJunkieAzza/projects/2`
- **Structured JSON:** `data/board.json` (same directory)
- **Counts:** 66 roadmap items (`Now`: 31, `Next`: 25, `Later`: 10), 110 backlog, 50 dependency edges, 19 stale on board, 39 untriaged graphics issues/PRs.
- **Before starting graphics work:** Check your target Area below for active `In review` / `In progress` items and touched files so you do not create conflicting branches off `main`.

## Active Bottlenecks (land these first)

- **#8079** [Now / In review] (Ready PR) — unblocks **9** (5 roadmap): Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread
  - Files: `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/emittance.rs, engine/nvforever/src/grass_fire_fx.rs` …
- **#8396** [Now / In progress] (Draft PR) — unblocks **5** (3 roadmap): [Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice)
  - Files: `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/emittance.rs` …
- **#8397** [Now / In progress] (Draft PR) — unblocks **4** (2 roadmap): [Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469)
  - Files: `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/emittance.rs` …
- **#5229** [Now / Ready] — unblocks **2** (2 roadmap): [Feature] Settings sweep: measure what each graphics row costs on the machine it runs on
- **#4698** [Next / Idea] — unblocks **3** (1 roadmap): [Feature] Enhanced look: window light beams in the air indoors, in place of the flat ray shapes (off by default)
- **#6469** [Now / In progress] — unblocks **3** (1 roadmap): [Feature] One medium for the air: one description per frame of fog, haze and dust, read by the per-pixel fog, the froxel grid, the clouds and the sky (#3032 stage 5)
- **#8230** [External / In review] (Ready PR) — unblocks **3** (1 roadmap): Volumetric clouds: ground shadows carved by the clouds' own shape (Physical lighting, off by default)
  - Files: `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/emittance.rs` …
- **#8535** [Not on it / In progress] — unblocks **2** (1 roadmap): [Feature] Ambient occlusion and bounce light: prepare the shared depth once
- **#6470** [Next / Idea] — unblocks **2** (0 roadmap): [Feature] Room volumes: interior beams cut to their window openings, then one pass for beams, placed fog and lamp glow (off by default)

## Untracked PR File Overlaps (97 pairs not yet linked in Waits on)

- **#8633** (untriaged) <-> **#8632** (untriaged): 48 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/nif_surface_bindings.wesl, engine/nvf-assets/src/terrain_pbr.wesl, crates/fnv-codemod/Cargo.toml, crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md`
- **#8632** (untriaged) <-> **#8631** (untriaged): 47 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/terrain_pbr.wesl, crates/fnv-codemod/Cargo.toml, crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md, crates/fnv-codemod/assets/luau_host.wasm`
- **#8633** (untriaged) <-> **#8631** (untriaged): 47 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/terrain_pbr.wesl, crates/fnv-codemod/Cargo.toml, crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md, crates/fnv-codemod/assets/luau_host.wasm`
- **#8327** (untriaged) <-> **#8631** (untriaged): 40 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/terrain_pbr.wesl, crates/fnv-codemod/Cargo.toml, crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md, crates/fnv-codemod/assets/luau_host.wasm`
- **#8221** (In review) <-> **#8230** (In review): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8221** (In review) <-> **#8453** (untriaged): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8230** (In review) <-> **#8453** (untriaged): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8327** (untriaged) <-> **#8632** (untriaged): 39 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/terrain_pbr.wesl, crates/fnv-codemod/Cargo.toml, crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md, crates/fnv-codemod/assets/luau_host.wasm`
- **#8327** (untriaged) <-> **#8633** (untriaged): 39 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/terrain_pbr.wesl, crates/fnv-codemod/Cargo.toml, crates/fnv-codemod/assets/SCRIPT-HOST-NOTICES.md, crates/fnv-codemod/assets/luau_host.wasm`
- **#8396** (In progress) <-> **#8221** (In review): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8396** (In progress) <-> **#8230** (In review): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8396** (In progress) <-> **#8453** (untriaged): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8397** (In progress) <-> **#8221** (In review): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8397** (In progress) <-> **#8230** (In review): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8397** (In progress) <-> **#8453** (untriaged): 39 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`
- **#8079** (In review) <-> **#8230** (In review): 37 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl`
- **#8079** (In review) <-> **#8453** (untriaged): 37 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl`
- **#8221** (In review) <-> **#8079** (In review): 37 shared renderer file(s): `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl`
- **#8377** (In progress) <-> **#8551** (untriaged): 16 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/reflection_cube.rs, engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs, engine/nvforever/src/env_light_log.rs, engine/nvforever/src/lights.rs`
- **#8641** (In review) <-> **#8641** (untriaged): 14 shared renderer file(s): `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/surface_buffer.wesl, engine/nvforever/src/codemod_pbr.wesl, engine/nvforever/src/grass.wesl, engine/nvforever/src/surface_buffer_count.wesl`
- **#8079** (In review) <-> **#8640** (untriaged): 10 shared renderer file(s): `engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/quality.rs, engine/nvforever/src/sky.rs, engine/nvforever/src/tree.rs`
- **#8221** (In review) <-> **#8640** (untriaged): 10 shared renderer file(s): `engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/quality.rs, engine/nvforever/src/sky.rs, engine/nvforever/src/tree.rs`
- **#8230** (In review) <-> **#8640** (untriaged): 10 shared renderer file(s): `engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/quality.rs, engine/nvforever/src/sky.rs, engine/nvforever/src/tree.rs`
- **#8396** (In progress) <-> **#8640** (untriaged): 10 shared renderer file(s): `engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/quality.rs, engine/nvforever/src/sky.rs, engine/nvforever/src/tree.rs`
- **#8397** (In progress) <-> **#8640** (untriaged): 10 shared renderer file(s): `engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_shadows.rs, engine/nvforever/src/quality.rs, engine/nvforever/src/sky.rs, engine/nvforever/src/tree.rs`

## Active Work & Unblocked Ready by Area

### Bounce light and ray tracing
- [In progress · Next] **#7082**: [Feature] Ray-traced bounce light: settle the look (contrast curve, the combined local look, lights split among lamps) after the stack lands | waits on #8069
- [In progress · Now] **#7647**: [Feature] Outdoor bounce light: opaque and alpha-tested glowing signs are not light sources (Freeside at night shows no change with the rows on)
- [In progress · Now] **#8065**: [Feature] Ray-traced bounce light: things in the data that should light their surroundings and do not (an inventory, and the first two slices)
- [In progress · Next] **#8069**: [Crash] Bounce light: graphics device lost about 20 s into a room on a Radeon 780M (driver 26.11.2), with #7985 in the build
- [In progress · Not on it] **#8527**: Smoke: rt-bounce-light-row judges a first start's kernel build time and fails when the driver's shader cache is cold | touches `tools/smoke/scenarios/21985-rt-bounce-light-first-start.toml, tools/smoke/scenarios/21990-rt-bounce-light-row.toml`
- [In progress · Not on it] **#8535**: [Feature] Ambient occlusion and bounce light: prepare the shared depth once
- [In progress · Not on it] **#8536**: [Feature] Try computing ambient occlusion and bounce light in one half-resolution march | waits on #8535

### Colour, HDR and post
- [In progress · Not on it] **#8538**: [Feature] Combine the final full-screen passes that only read their own pixel

### Effects and particles
- [In review · Not on it] **#5841**: [Bug] TTW Riverboat Landing: the smoke pillar's puffs are enormous (testsmokepillermesh01.nif, grow-fade from 0.08?) (player report, 0.9.0) | touches `engine/nvforever/src/particles.rs, docs/handoff/observer-checks.md, docs/spec-notes/particles.md, tools/smoke/scenarios/23000-ttw-riverboat-landing-smoke.toml, tools/smoke/smoke/runner.py`…

### Fog, air and volumetric light
- [In progress · Now] **#6469**: [Feature] One medium for the air: one description per frame of fog, haze and dust, read by the per-pixel fog, the froxel grid, the clouds and the sky (#3032 stage 5) | waits on #8396, #8397
- [In progress · Now] **#8396**: [Post 0.10.0] Physical air: one description of the air for the aerial table and the clouds' own terms, no picture change (#6469, first slice) | waits on #8079 | touches `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`…
- [In progress · Now] **#8397**: [Post 0.10.0] Physical air: the far air floor gathers the low air along a rising ray (#6469) | waits on #8396 | touches `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`…
- *Unblocked Roadmap Ready:* **#7083** (Now: [Feature] Near dust: wind-blown dust close to the camer)

### Lighting
- [In review · Next] **#5373**: Physical lighting: macro_sky_visibility (roofs, overhangs) always returns 1, its screen cap is 0.12 px | waits on #5649
- [In review · Next] **#5649**: Physical lighting: the macro sky visibility caps its reach in pixels, not by the bare share | touches `engine/nvforever/src/ssao.rs, engine/nvforever/src/ssao.wesl, docs/design/graphics-enhanced.md`
- *Unblocked Roadmap Ready:* **#4818** (Next: First-person hands and held weapon look flat next to th)

### Materials and characters
- [In review · Next] **#8634**: [Feature] The screen-space bounce light reads the thin surface buffer (#6151 milestone 2): wider writers, real normals, then real surface colour | waits on #8535, #8641
- [In progress · Not on it] **#8395**: NIF main pass: every position derivative taken camera-relative (hair, iris, terrain blend, soft fade, skin detail, bounce face, anti-tiling footprint; #8261's siblings) | touches `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/terrain_pbr.wesl, engine/nvforever/src/rtgi_volume.wesl, docs/design/graphics-enhanced.md, docs/design/rtgi-volume.md`…
- *Unblocked Roadmap Ready:* **#6151** (Next: [Feature] A thin surface buffer (albedo, normal, roughn)

### Performance and memory
- *Unblocked Roadmap Ready:* **#2754** (Now: Reports: a 2 GB GPU (GT 1030) runs out of VRAM with the), **#5439** (Next: [Crash] GPU out of memory 3-10 s after a worldspace tra), **#6472** (Next: [Feature] Memory under budget: opt-in effects step down)

### Photo mode and tools
- [In progress · Next] **#6016**: [Feature] A shared base for live in-game tools (pause, free camera, hidden interface, one panel look), taken out of Photo Mode; the preset editor as its second user
- [In progress · Not on it] **#7667**: Visual Preset Editor: Save on a built-in preset explains why and offers Duplicate instead of being greyed out
- *Unblocked Roadmap Ready:* **#5831** (Next: [Feature] In-game visual preset editor, built on bevy_e), **#6182** (Next: [Feature] Photo Mode: camera paths that can be saved an)

### Plan
- [In progress · Next] **#3009**: [Feature] Ray-traced global illumination: what Bevy's Solari needs, and a route that fits the present lighting
- [In progress · Now] **#3032**: [Feature] Enhanced look: one volumetric medium for clouds, light in the air and wind-blown dust, off by default
- [In progress · Not on it] **#3827**: [Feature] Enhanced graphics: an opt-in physical lighting mode (physical PBR, SSGI, AO denoise, foliage and grass shadows, window light rays)
- [In progress · Now] **#5197**: [Feature] Graphics presets: one model for look, quality tiers, display performance and a first start by hardware, so Low runs faster than High
- [In progress · Now] **#6214**: [Plan] Graphics roadmap: settle the renderer's shared resources, then land the open work in dependency order
- [In progress · Next] **#6479**: [Plan] Physical lighting: when the row counts as finished (bugs, look limits, material values, cost, pictures, how a player turns it on)

### Reflections and environment light
- [In review · Now] **#6467**: [Feature] One environment light: one module owns each view's cube (sky light, authored reflections, the scene cube), then room projection and fills off the main thread
- [In progress · Now] **#8377**: [Post 0.10.0] Environment light: one module owns each view's EnvironmentMapLight, no picture change (#6467 slice 1) | touches `engine/nvf-assets/src/nif_material.wesl, engine/nvf-assets/src/reflection_cube.rs, engine/nvf-shader-tests/tests/legacy_pbr_hooks/reflection_gate.rs, engine/nvforever/src/env_light_log.rs, engine/nvforever/src/lights.rs`…
- *Unblocked Roadmap Ready:* **#6035** (Now: [Feature] Reflections on authored materials: an optiona)

### Settings and presets
- *Unblocked Roadmap Ready:* **#5229** (Now: [Feature] Settings sweep: measure what each graphics ro), **#6475** (Now: [Feature] Presets step 4: a first start chosen by the h)

### Shadows
- [In review · Not on it] **#5246**: Interior cells keep directional Sun shadow_maps_enabled=true (4 cascades to 8,000 units culled indoors) | touches `engine/nvforever/src/graphics.rs, engine/nvforever/src/sky.rs`
- [In review · Not on it] **#6597**: [Bug] Lamp shadows: a frozen copy of the player's shadow (arms out) stays on the wall after entering the Atomic Wrangler (player report, 0.9.2)
- [In progress · Later] **#8201**: [Feature] Terrain shadows: far land and placed rocks and buildings cast across the vista (a far sun height map), off by default
- [In progress · Not on it] **#8276**: [Crash] ALCS (lamp shadows) holds 0.25-1.5 GB the memory budget never counts or sheds, and its cube textures are the first allocation to fail in half of GPU out-of-memory crashes (0.9.x)

### Sky, clouds and weather
- [In review · Now] **#8079**: Weather fades under the volumetric clouds: a longer fade the clouds follow, rain at one moment, the ground map off the main thread | touches `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl, engine/nvforever/src/cloud_shadow_field.wesl`…
- [In review · Now] **#8221**: [Feature] Volumetric clouds: ground shadows that belong to their clouds (the ground map carved by the clouds' own shape noise), Physical lighting only | touches `engine/nvforever/src/cloud_archetype_march.wesl, engine/nvforever/src/cloud_archetypes.rs, engine/nvforever/src/cloud_ground_carve.rs, engine/nvforever/src/cloud_height.rs, engine/nvforever/src/cloud_ibl.wesl`…
- [In progress · Now] **#4727**: Volumetric clouds: the deck sits about 290 m above wherever the game was loaded
- [In progress · Now] **#5492**: [Feature] Volumetric clouds: let the cloud cover change more slowly than the weather's 30 s fade, so clouds don't form or vanish at every region border | waits on #8079
- [In progress · Now] **#6874**: [Feature] Volumetric clouds, later: cloud kinds by height (high, mid, low, towers) chosen from the weather and the land, off by default
- [In progress · Not on it] **#8368**: [Bug] Volumetric clouds: haze, ripples and lightning jump when the row is switched off mid-fade, and Cloud shadows off and on shows the old ground map (follow-up to #8079 and #8230)
- [In progress · Not on it] **#8523**: [Bug] Volumetric clouds: during a weather fade the sky's two start lines are logged every frame (about 90 a second)
- *Unblocked Roadmap Ready:* **#8061** (Now: [Feature] Code mods: let a mod steer the volumetric clo)

### Terrain
- [In progress · Not on it] **#5682**: [Differs?] A gap in the ground along a concrete wall at WastelandNV (-26 800, 50 700); two co-op players report it (player report) | waits on #8279
- *Unblocked Roadmap Ready:* **#7344** (Next: [Feature] Terrain parallax shadows: self-shadow under D)

### Upscaling and anti-aliasing
- [In review · Now] **#2414**: [Feature] Upscaler: a simple bilinear choice for low-end GPUs (render at a lower resolution, no motion vectors), off by default
- [In review · Not on it] **#5026**: feat(android): switch performance presets to SGSR 2 and add 33% Ultra Performance scale | touches `engine/nvforever/src/upscaler.rs, docs/android.md, docs/design/android-performance.md, docs/design/settings-page.md, docs/design/settings-tweaks-layout.md`…
- [In review · Not on it] **#6582**: [Feature] Allow FSR 3.1 Frame Generation while using DLSS Super Resolution | touches `engine/nvforever/src/frame_gen.rs, engine/nvforever/src/graphics.rs, docs/design/dlss-upscaling.md, docs/design/frame-generation.md, docs/dlss.md`…
- [In review · Not on it] **#7096**: [Bug] macOS/Metal: Physical lighting quits the game (sky pipelines need 17–18 fragment samplers) | touches `engine/nvf-shader-tests/tests/sky.rs, engine/nvforever/src/sky.rs, engine/nvforever/src/sky.wesl, engine/nvf-shader-tests/tests/support/mod.rs, engine/nvforever/src/atmo_luts.rs`…
- [In review · Not on it] **#7298**: [Crash] 2x multisampling: the memory-budget shed steps 4x -> 2x, and 2x is a sample count wgpu does not guarantee, so creating the view's colour and depth targets fails validation and the game stops
- [In progress · Not on it] **#5015**: [Feature] Support opt-in Apex Neural Rendering (ANR) frame generation via DLSS-style user download
- [In progress · Not on it] **#5017**: [Feature] Switch Android performance presets to SGSR 2 and add 33% Ultra Performance render scale

## Needs Triage (39 recent open graphics issues/PRs not on projects/2)

- [PR · high] **#8641** -> *Materials and characters*: Surface buffer: every opaque material writes its normal, roughness and a bounce kind (#8634, slice a) | **FILE OVERLAP with** #8641 (14 files), #8395 (3 files), #8640 (3 files), #8377 (2 files), #8544 (2 files), #8551 (2 files), #8327 (1 files), #8631 (1 files), #8632 (1 files), #8633 (1 files)
- [Draft PR · high] **#8551** -> *Reflections and environment light*: [Post 0.10.0] Environment light: the scene cube captures under Physical lighting (#6467 slice 3a) | **FILE OVERLAP with** #8377 (16 files), #8395 (2 files), #8544 (2 files), #8641 (2 files), #8641 (2 files), #8327 (1 files), #8631 (1 files), #8632 (1 files), #8633 (1 files)
- [PR · high] **#8511** -> *Materials and characters*: perf(shader,render): compose WESL outside the pipeline shader cache lock | **FILE OVERLAP with** #8550 (1 files)
- [PR · high] **#8550** -> *Materials and characters*: perf(render,nvforever): expand startup pipeline replay cap and balance list pool workers | **FILE OVERLAP with** #8511 (1 files)
- [PR · high] **#8544** -> *Terrain*: perf(assets,nvforever): keep mesh terrain blend scalars out of shader specialization | **FILE OVERLAP with** #8395 (4 files), #8632 (3 files), #8633 (3 files), #8327 (2 files), #8377 (2 files), #8551 (2 files), #8631 (2 files), #8641 (2 files), #8641 (2 files)
- [Draft PR · high] **#8640** -> *Terrain*: Advanced weather: one wind for grass, plants, trees and clouds, storms and rain that follow it (needs work) | **FILE OVERLAP with** #8079 (10 files), #8221 (10 files), #8230 (10 files), #8396 (10 files), #8397 (10 files), #8453 (10 files), #8266 (3 files), #8641 (3 files), #8641 (3 files), #5246 (2 files), #6582 (2 files), #7096 (2 files), #5841 (1 files)
- [PR · high] **#8620** -> *Fog, air and volumetric light*: [Post 0.10.0] One medium, Display side: one fog curve and one weather-fog decode on the CPU, no result changes (#6469, slice D1) | **FILE OVERLAP with** #8079 (4 files), #8221 (4 files), #8230 (4 files), #8396 (4 files), #8397 (4 files), #8453 (4 files)
- [PR · high] **#8327** -> *Terrain*: codemods: owned camera feeds, first-person mounts, routed input and world presentation | **FILE OVERLAP with** #8631 (40 files), #8632 (39 files), #8633 (39 files), #8395 (3 files), #8544 (2 files), #8377 (1 files), #8551 (1 files), #8641 (1 files), #8641 (1 files)
- [Draft PR · high] **#8633** -> *Terrain*: nvforever: add bounded exterior surface-weather simulation, storm curtains, and demo codemod | **FILE OVERLAP with** #8632 (48 files), #8631 (47 files), #8327 (39 files), #8395 (3 files), #8544 (3 files), #8377 (1 files), #8551 (1 files), #8641 (1 files), #8641 (1 files)
- [Draft PR · high] **#8632** -> *Terrain*: render,shaders: add zero-default SurfaceField globals and surface wetness/clothing WESL shading | **FILE OVERLAP with** #8633 (48 files), #8631 (47 files), #8327 (39 files), #8395 (3 files), #8544 (3 files), #8377 (1 files), #8551 (1 files), #8641 (1 files), #8641 (1 files)
- [Draft PR · high] **#8631** -> *Terrain*: codemods: add opt-in transactional surface-weather host API and Luau bridge | **FILE OVERLAP with** #8632 (47 files), #8633 (47 files), #8327 (40 files), #8395 (3 files), #8544 (2 files), #8377 (1 files), #8551 (1 files), #8641 (1 files), #8641 (1 files)
- [Draft PR · high] **#8453** -> *Sky, clouds and weather*: [Post 0.10.0] Volumetric clouds: depth under overcast, a softer sun through cloud, no flare while weather fades (#8429, #8430) | **FILE OVERLAP with** #8221 (39 files), #8230 (39 files), #8396 (39 files), #8397 (39 files), #8079 (37 files), #8640 (10 files), #8620 (4 files), #7096 (2 files), #8266 (2 files), #5246 (1 files)
- [PR · high] **#8517** -> *Materials and characters*: perf(shader,nvforever): raise composed WGSL budget to 256 MiB and gzip-compress saves | active in area: #8634, #8395
- [PR · high] **#8639** -> *Terrain*: fix(ui): return live omitted alpha/brightness/visible defaults for <image> tiles | active in area: #5682
- [PR · high] **#8234** -> *Terrain*: Seamless doors: fade in/out and the door opening a little (Door transition row) | active in area: #5682
- [PR · high] **#8440** -> *Performance and memory*: Display: add a 40 fps frame-rate limit choice
- [Draft PR · medium] **#7406** -> *Materials and characters*: Launcher: add Phase 4 skin geometry foundation and expand custom themes design doc (#6949) | active in area: #8634, #8395
- [PR · medium] **#8542** -> *Performance and memory*: perf(nvforever): flush pipeline caches on exit and prewarm distance-dithered meshes
- [PR · medium] **#8494** -> *Terrain*: perf(nvforever): drive mesh terrain blend updates from material events | active in area: #5682
- [PR · medium] **#8439** -> *Fog, air and volumetric light*: Reuse the outdoor aerial LUT when returning through seamless doors | active in area: #8396, #8397, #6469
- [Issue · high] **#8643** -> *Terrain*: [Feature] Full built-in LOD generation (all terrain levels, texture-aware cache, and object LOD) to remove the need for xLODGen/FNVLODGen | active in area: #5682
- [Issue · high] **#8605** -> *Sky, clouds and weather*: [Feature] Rain from its clouds: drops lean with the wind and stop at roofs, and distant rain shows under the cloud base | active in area: #8079, #5492, #8221, #4727, #6874
- [Issue · high] **#8603** -> *Sky, clouds and weather*: [Feature] One wind for grass, trees and clouds: gusts from the weather record that travel across the land | active in area: #8079, #5492, #8221, #4727, #6874
- [Issue · high] **#8628** -> *Sky, clouds and weather*: [Feature] Advanced weather: one setting for wind, plants, rain and storms that move together | active in area: #8079, #5492, #8221, #4727, #6874
- [Issue · high] **#8619** -> *Upscaling and anti-aliasing*: [Bug] DLSS Frame Generation on but generating no frames after the window's swapchain was re-made at the start (RTX 5060, 4K) (0.10.0 log audit) | active in area: #2414, #5026, #6582, #7096, #7298
- [Issue · high] **#8601** -> *Performance and memory*: [Bug] Deferred present causes periodic ~35–46 ms frametime spikes when GPU-bound under VSync (FifoRelaxed)
- [Issue · high] **#8543** -> *Materials and characters*: [Feature] Move mesh terrain blend scalars into the blend material buffer instead of shader defs | active in area: #8634, #8395
- [Issue · medium] **#8630** -> *Sky, clouds and weather*: [Feature] Thunderstorms that feel violent: driving rain, stronger wind, closed-in distance, more lightning | active in area: #8079, #5492, #8221, #4727, #6874
- [Issue · medium] **#8604** -> *Terrain*: [Feature] Grass by distance: reduced far plants and steady thinning on the instanced path, installed assets only | active in area: #5682
- [Issue · medium] **#8592** -> *Bounce light and ray tracing*: [Bug] Huge stutters that come and go, in menus and in play, on an RTX 4070 (player report) | active in area: #8535, #8069, #7082, #7647, #8065
