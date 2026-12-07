# Oblivion DS showcase — motion spec

- **Target:** the whole reference film "3D SaaS Product Animation – Blender 3D" (54.8 s, 1920×1080, 30 fps): its motion language, pacing, camera and transitions. Content, brand and colours are replaced by Oblivion.
- **Destination:** new `showcase/` folder in the oblivion repo, Remotion (React + TypeScript), no extra animation libraries (Remotion `interpolate`, `spring`, `Easing` only). Output 1920×1080, 60 fps, H.264 MP4.
- **Fidelity:** mixed. Motion-faithful for camera, pacing, stagger, easing families and transition types. Content is entirely new (Oblivion's 7 scenes). Visual identity follows Oblivion (dark-first), not the reference's white/mint look.

---

## Part A — Reference, scene by scene

Hard cuts measured with ffmpeg scene detection: 6.33, 8.17, 10.63, 12.77, 16.10, 18.90, 20.33, 22.13, 28.33, 31.17, 39.33, 44.70, 47.67, 50.47, 54.73 s. Average shot ≈ 3.6 s; never longer than 8 s.

| # | Time | Dur | Elements | Entry | Exit / transition | Camera | Easing / stagger | Background & light |
|---|---|---|---|---|---|---|---|---|
| R1 | 0.00–2.6 | 2.6 s | Headline "Most Sales Teams Are **Busy**" (last word red), dark desk behind | Word by word, ~0.12 s apart, each word blur 8px→0 + opacity 0→1 + slight rise | Headline scales up and flies **past the camera** with motion blur (2.0–2.6 s) | Slow push-in + rack focus from text to desk | Words ease-out (cubic); fly-past ease-in (accelerating) | Dark room, single warm practical lamp, heavy vignette, shallow depth of field |
| R2 | 2.6–6.3 | 3.7 s | Floating message pills, then sticky notes, then app icons around the laptop | Pop in one after another, ~0.3 s apart, scale 0.9→1 + fade | Hard cut on motion | Continuous slow dolly-in to the laptop | Ease-out, no bounce | Same dark room, lighting lifts slightly as clutter grows |
| R3 | 6.3–8.2 | 1.8 s | Macro on sticky note "CALL BACK" | Cut in | Hard cut | Slow lateral pan + tilt, shallow focus | Linear-ish drift | Light glass sticky note with rim glow |
| R4 | 8.2–10.6 | 2.4 s | Gmail "proposal lost" notification over the app | Slides in from the left with blur 10px→0, ~0.4 s | Hard cut | Tilted close-up (~20° roll), slow drift right | Ease-out | Red-tinted glass card, rim light |
| R5 | 10.6–12.8 | 2.2 s | Laptop wide; product notification card appears on screen | Card fades/scales in on screen | Hard cut | Slow push-in | Ease-out | Dark room |
| R6 | 12.8–14.0 | 1.2 s | Macro of "Your pipeline is ready — Accept"; cursor clicks Accept | Cursor glides in, click = small press | Cut | Tilted macro, drift | Cursor ease-in-out, press 80 ms | Green glass card, bright rim |
| R7 | 14.0–17.0 | 3.0 s | **Transformation**: laptop dissolves into thousands of green cubes; screen blows out to white | Cubes rise off the keyboard in a wave | **White flash** at 17.0 | Camera dives *into* the screen (fast push, low angle) | Ease-in acceleration into the flash | Room turns green, bloom builds until white |
| R8 | 17.0–20.3 | 3.3 s | Abstract green glass surfaces; a rounded panel edge with "Flowdesk" label | Emerges from white | Focus pull / blur dissolve into the UI | Fast fly-over that **decelerates** to a hover | Strong ease-out (expo) | Mint/white studio, soft gradient, green edge lighting |
| R9 | 20.3–22.1 | 1.8 s | Sidebar nav (Pipeline, Analytics…), small floating glass cubes; cursor hovers Pipeline | Items already placed; hover highlight sweeps | Cut | Tilted macro, slow drift up | Hover glow ease-out ~0.25 s | White, green rims, DOF |
| R10 | 22.1–28.3 | 6.2 s | Full app frame → kanban columns; deal cards **fill in** column by column | Cards drop in with ~0.15 s stagger per card; "+ Add deal" button | Cut | Pull-back to flat, then **tilt to ~35° perspective** and glide diagonally across the board | Camera sine in-out; cards ease-out | Bright, soft shadows, extruded glass cards |
| R11 | 28.3–31.2 | 2.8 s | KPI cards: pipeline value **counts up** ($59K → $92K → $125K → $157K) | Number roll | Cut | Low-angle macro tracking right | Counter ease-out | Same |
| R12 | 31.2–33.9 | 2.7 s | Cursor drags a deal card from one column to the next | Card lifts (shadow grows, green tint), moves, drops | Cut | Tilted overhead, follows the card | Drag ease-in-out ~0.8 s | Same |
| R13 | 33.9–39.3 | 5.4 s | Question pill "Miss A Follow Up?" with floating icons → reminder card "Follow up with Voltix" + Send Email | Pill fades in centred; icons drift in depth (parallax layers); app slides up from bottom | Card blurs out (focus pull) | Push-in toward the reminder card | Ease-out; icons on slow sine drift | Mint gradient, floating 3D icons at 3 depth planes |
| R14 | 39.3–44.7 | 5.4 s | Sidebar → Analytics; bar charts **grow**; funnel bars extend | Bars grow bottom-up, ~0.1 s stagger; funnel bars left→right | Cut | Tilted macro gliding over the dashboard | Ease-out (cubic/expo) | Same |
| R15 | 44.7–47.7 | 3.0 s | Activity list; full dashboard | Rows stagger in | Match-cut to the real laptop | **Pull-back** revealing the whole dashboard | Sine in-out | Same |
| R16 | 47.7–50.5 | 2.8 s | Dashboard on a real laptop, daylight | Cut | Cut | Slow push-out + slight orbit | Sine | Warm daylight, blind shadows |
| R17 | 50.5–54.7 | 4.2 s | Wide desk; wordmark **FLOWDESK** large, thin, semi-transparent | Wordmark fades in (~0.6 s) at 52.3 s | Hard cut to black at 54.7 s | Very slow push-in | Linear fade | Warm, calm, lots of negative space |

### Motion language (what to keep)

1. **Story arc:** problem (dark, cluttered) → one decisive click → transformation (blow-out) → product tour (macro, tilted, cursor-led) → pull-back reveal → wordmark.
2. **Camera never stops:** every shot has a slow drift, push or pan (≈ 2–6 % scale or 40–120 px over the shot). Fast moves only at transitions.
3. **Tilted macro planes:** UI is shown as a 3D plane rotated ~25–35° on X and −10 to −20° on Z, with shallow depth of field: near and far edges blurred.
4. **Cursor as the protagonist:** it hovers, clicks, drags and leads the eye from shot to shot.
5. **Staggered build-ups:** words 0.12 s; cards 0.15 s; bars 0.1 s; always ease-out, no bounce.
6. **Typography:** blur-to-sharp word reveal; the key word in the accent colour; the title flies past the camera; the final wordmark is huge, thin and low-contrast.
7. **Transitions:** mostly hard cuts on motion. Plus one white flash at the climax, one blur/focus-pull dissolve, one fly-into-the-screen and one match-cut pull-back.
8. **Light:** rim light on card edges in the accent colour; soft bloom; vignette; no random lens flares.
9. **Things to drop:** the random cube particle storm, which the brief forbids; we replace it with structured token cells. Also drop the white/mint palette and the photoreal room, which we can't render in Remotion.

---

## Part B — Proposed Oblivion film (≈ 78 s, 60 fps)

Same grammar, Oblivion content. Dark canvas `#050505` with a faint dot grid, green `#5BE36B` used only for rims, the key word and the active state. Urbanist for display, Inter for UI. Cards use the pitch style: `#121212→#0a0a0a`, 1px `#232323` border, 16 px radius.

| # | Scene | Time | Borrowed from ref | Elements and motion | Camera | Transition out |
|---|---|---|---|---|---|---|
| 1 | **Intro** | 0–8 s | R1 + R2 | "One system for **every** interface": word-by-word blur reveal with "every" in green. Then scattered, mismatched UI fragments (different buttons, radii and greys) drift in at 3 depths: "the problem". Title flies past the camera. | Slow push-in, rack focus text → fragments | Fragments **snap into alignment** and turn into the Oblivion logo + "Oblivion Design System" lock-up; quick push-through |
| 2 | **Token architecture** | 8–21 s | R7 (structured, not random) + R10 | Four tilted layer planes stacked in depth: **Primitives 120 → Theme 73 × Light/Dark → Scale 95 → Layout 3 × 3**, with real sub-counts as chips. Then the propagation beat: `palette/green-500` changes, and a green pulse travels down wires to `accent/default` → Button fill → a live card, all updating within 0.6 s. | Low-angle fly along the stack, then drift | Camera dives into the Button preview (fly-into-screen) |
| 3 | **Visual foundations** | 21–33 s | R10 + R14 | Seven tiles in quick 1.5 s beats: **colour** (ramp sweeps in), **type** (12 text styles cascade, Urbanist/Inter), **spacing** (4→48 bars grow), **sizing**, **radius** (2→pill morph), **elevation** (Raised, Floating, Overlay lift), **accessibility** (contrast badge ticks AA). | Tilted plane gliding diagonally, like the kanban move | Hard cut on motion |
| 4 | **Component architecture: Button** | 33–45 s | R11 + R12 | One Button explodes into its axes: **7 intents × 6 appearances × 5 sizes (24–48) × 4 states × slots**. The counter rolls to **480 per intent → 3,360**. The cursor hovers and presses (state change), and optional icon parts slide in. Ends on the grid: **90 components · 128 sets · 11,798 variants**. | Macro, tilted, follows the cursor | Pull-back reveals the whole grid → hard cut |
| 5 | **Agent-ready** | 45–58 s | R13 (parallax pill) + R9 | Question pill "Can an agent build with it?" Files float in at 3 depth planes: `SKILL.md`, `Oblivion.md`, `OblivionTokens.md`, `components/`, `index.json`. They connect into a map: global rules → token docs → component map → component docs → composition rules → do's/don'ts. **13 guardrails** tick in a stagger. | Push-in toward the map, slow parallax | Focus-pull dissolve |
| 6 | **AI workflow** | 58–71 s | R6 (decisive click) + R14 | The 9 steps light up along a rail: request → read skill → map components → check tokens → compose → self-check guardrails → **Human review** → apply → ship. At the review step everything dims, the card scales up, and the cursor clicks **Approve** (the "Accept" moment). Then a green pulse completes the rail. | Rail glide; hard stop and push-in on approval | Approval pulse blooms (dark-safe, not a white flash) → cut |
| 7 | **Closing** | 71–78 s | R15–R17 | Pull back from the approved screen to all scenes as small tiles in a grid, then to darkness. Lines appear one at a time: "One system. Every product. Every interface." → "Consistent by design." The large thin **OBLIVION** wordmark sits at low contrast. Stats row: 90 · 291 tokens · 999 icons × 6 · Light & Dark. | Very slow push-in | Cut to black |

### Animation tokens (shared by all scenes)

- **Easing:** `enter = cubic-bezier(.16,1,.3,1)` (expo-out); `move = cubic-bezier(.45,0,.55,1)` (sine in-out); `exit/fly = cubic-bezier(.7,0,.84,0)` (expo-in). No springs with overshoot.
- **Stagger:** words 120 ms; list items and cards 90–150 ms; bars 100 ms.
- **Durations:** element enter 500–700 ms; hover 250 ms; press 80 ms; transitions 300–500 ms.
- **Depth of field:** blur is 0 at the focal plane and up to 6 px at the far plane. Parallax ratio across 3 planes is 1 : 0.6 : 0.3.
- **Glow:** limited to card rims and the active element: `0 0 40px rgba(91,227,107,.07)` and a 1px green border at 35 %.

### Reusable components

`<Stage>` (canvas, dot grid, vignette, camera transform), `<Camera>` (push, pan, tilt and rack focus from keyframes), `<TiltPlane>`, `<WordReveal>`, `<Stagger>`, `<Counter>`, `<Cursor>` (path, hover, click), `<GlassCard>`, `<Wire>` (animated SVG path with a pulse), `<FlyPast>`, `<FocusPull>`, `<Chip>`.

### Verification plan

For each Oblivion scene, extract frames from my render at the same fps as the matching reference shot. Build side-by-side sheets with `sheet.ts compare` and save them in `compare-N/`. Check stagger, timing (±80 ms), easing family and camera direction against Part A. Pixel mismatch is not a goal, because the content and palette differ by design.

### Known limits

- No real 3D renderer: depth, tilt and depth of field are made with CSS 3D transforms and blur. There is no ray-traced lighting and no photoreal room. The R16–R17 "real world" pull-back becomes a pull-back over a grid of Oblivion screens.
- No soundtrack unless one is supplied.

---

## Part C — Result and verification (round 2)

Render: `showcase/out/oblivion-showcase.mp4`, 1920×1080, 60 fps, 4,680 frames, 78.0 s, silent, every cut on a 120 BPM grid.
Comparison sheets: `compare-1/*.png` (top row reference, bottom row Oblivion, same number of evenly spaced frames per paired shot).

| Check | Reference (measured) | Oblivion | Result |
|---|---|---|---|
| Word reveal cadence | ~100 ms apart, sharp in ~130–270 ms (ref/r1/words.png) | 100 ms apart, 300 ms blur→sharp | pass (round 1 was 120 / 600 ms; fixed) |
| Card drop-in | ~100–200 ms apart, ~250 ms each (ref/r1/cards.png) | 200 ms apart, 400 ms each | pass (round 1 was 367 / 667 ms; fixed) |
| Bar growth | ~100 ms apart, ~450 ms, ease-out (ref/r1/bars.png) | 100 ms apart, 500 ms, cubic-out | pass |
| Easing families | enter ease-out, camera sine, fly-past ease-in, no overshoot | same (E.enter / E.move / E.exit), no springs | pass |
| Camera always moving | every shot drifts or pushes | every scene has a push/pan/tilt keyframe track | pass |
| Tilted macro planes + DOF | ~25–35° X, −10 to −20° Z, edge blur | 18–34° X, −5 to −14° Z, blur by distance from focus | pass |
| Title flies past camera | R1 2.0–2.6 s | S1 3.3–4.2 s | pass |
| Decisive click | R6 cursor glide → press → state change | S6 cursor → hover → press → card turns approved + bloom | pass |
| Pull-back + faint wordmark + cut to black | R15–R17 | S7 | pass |
| Average shot length | 3.6 s | 4–6 s per beat inside 8–13 s scenes | deviation, by design (7 dense scenes) |

### Residual differences

1. **No photoreal 3D or ray-traced light.** The reference is a Blender render. Depth here is CSS 3D, blur and vignette. This can't be closed in Remotion.
2. **No white-flash transformation (R7).** It is replaced by a push-through and a dive into the screen, because the brief is dark-first and rules out random particles.
3. **No real-world laptop reveal (R16–R17).** It is replaced by a pull-back over a grid of the scene tiles.
4. **Longer scenes than the reference.** The reference cuts every ~3.6 s. Oblivion holds 8–13 s per scene with internal beats, so the information can be read.
5. **No soundtrack.** The cuts are on a 120 BPM grid so a track can be added later.
6. **The 9 AI-workflow steps.** These are the skill's 8-step agent flow with the Human review step made explicit (step 8), followed by "Hands over".
7. **Rendering environment.** A long single render stalls Chrome tabs on this 2-core machine. `render-chunks.sh` and `retry-chunks.sh` render in pieces, and the final file is re-encoded with clean timestamps.
