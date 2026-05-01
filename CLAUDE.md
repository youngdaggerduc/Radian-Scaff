# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Goal

We are building a **chaotic 2D scaffolding stacker game** rendered with React Three Fiber using an orthographic camera for a pure side-view perspective. Players drop scaffolding pieces (planks, poles, connectors) from above and try to stack them as high as possible without the tower collapsing. Physics are powered by cannon-es with all bodies locked to the X/Y plane — Z movement and X/Y rotation are disabled so the simulation stays strictly 2D. The art style is bright, vibrant, and cartoon-like with gradient skies and saturated colours.

## Physics Tuning

Tuned for a **forgiving 2D arcade feel** — pieces should wobble convincingly but settle into a stable stack within a second or two.

**Global (`App.jsx` `<Physics>` props):**
| Setting | Value | Why |
|---|---|---|
| `gravity` | `-16` (was `-20`) | Slower falls = more time to read placements, less violent landings |
| `iterations` | `12` (was default 5) | Solver converges harder per step → tall stacks don't jitter apart |
| `friction` | `0.85` (was `0.6`) | Pieces grip each other; reduces sliding during settle |
| `restitution` | `0.18` (was `0.20`) | Slight bounciness, but not so much pieces re-launch off the stack |
| `contactEquationStiffness` | `1e7` | Stiffer contacts = less interpenetration on heavy pieces (water tank) |
| `contactEquationRelaxation` | `3` | Pairs with stiffness for stable stacking without explosions |

**Per-piece (`DroppedPiece`):**
- `linearDamping: 0.18` — gentle drag, kills horizontal drift after landing
- `angularDamping: 0.88` — rotational wobbles damp out fast; pieces don't spin endlessly
- `mass`: per-module values (range 2 → 9). Cannon's solver naturally makes higher-mass pieces feel inertial.

**The "feels heavier" mechanic — landing kick:**
A one-shot lateral impulse (`variant.landingKick`, ±0.5 N·s) is applied via `api.applyLocalImpulse` on the first `onCollide`. The magnitude is **constant**, *not* scaled by mass. Result:
- Mass 2 (narrow tower): Δv ≈ ±0.25 m/s → visible wobble
- Mass 5 (typical): Δv ≈ ±0.10 m/s → small bump
- Mass 9 (water tank): Δv ≈ ±0.05 m/s → barely moves — reads as "this thing is heavy"

A `useRef` flag (`landedRef.current`) ensures the kick fires exactly once per piece, regardless of how many subsequent contacts occur.

**Hanging attachments are deliberately loose** (`linearDamping: 0.25`, `angularDamping: 0.28`) so the bucket and crane hook keep visibly swinging for several seconds after landing — the chaos modules feel alive instead of locking up.

**Per-spawn rotation tamed** to ±0.11 rad (was ±0.13) so newly-spawned pieces are slightly tilted but rarely hit the stack at a bad enough angle to ruin a tower on touch.

**Suggestions to improve stacking feel — what do you think?**
- Add a brief `linearDamping` boost (~0.4) for the first ~0.3 s after a piece lands, then relax back to 0.18, to "lock" placements without making mid-air pieces sluggish.
- Make `restitution` per-module: hard pieces (crate, water tank) bounce less; wood-y pieces (planks, ladders) bounce a touch more.
- Increase friction further between piece-on-piece contacts but keep ground friction lower, so the stack grips itself but the *bottom* piece can be nudged off-screen for failure conditions.
- Apply a gentle settling impulse downward when angular velocity drops below a threshold — pieces "click" into place visually.
- Consider sleeping bodies (`allowSleep: true` + `sleepSpeedLimit`) once the stack is stable, for a snappier feel and lower CPU.
- Variable solver iterations: ramp from 12 down to 8 once the stack is quiescent; back up to 16 momentarily on each new drop for cleaner contact resolution.

## Random Spawning

The fixed `+8 mod 21` cycle was replaced with a **bag-shuffle** scheme inspired by Tetris's 7-bag, plus a per-spawn visual variant. Lives in `frontend/src/modules/random.js`.

**How it works:**

1. **Bag shuffle** (`createBag` + `drawFromBag` in `random.js`).
   - At init, all 21 module indices `[0..20]` are Fisher-Yates shuffled into a bag.
   - Each drop draws the front of the bag.
   - When the bag empties, it's refilled with a fresh shuffle. If the new bag's first index equals the *just-drawn* index, positions 0 and 1 are swapped — so the player never sees the same module twice in a row, even across bag boundaries.
   - Net effect: every module appears exactly once per 21-piece window. No long droughts, no clusters of repeats.
2. **Per-spawn variant** (`rollVariant` in `random.js`). Each spawn gets:
   - `hueShift`: ±0.08 (in Three.js HSL units → roughly ±29° hue rotation). Applied via `Color.offsetHSL` at the `OutlinedBox` level so every shape inside the module — including hanging attachments — shifts coherently.
   - `rotationZ`: ±0.13 rad (~±7.5°). Applied as the body's *initial* rotation in `useCompoundBody`, so the swinger arrives slightly tilted and the dropped piece keeps that bias as physics takes over.
3. **State carriage.** The variant is rolled once when a module becomes the swinger. On drop, that exact variant is stored on the dropped piece (so its color & tilt persist), and a fresh variant is rolled for the new swinger.
4. **Lint-safe randomness.** All `Math.random` calls live in `random.js` (plain JS module, not React render context). Initial state uses `useState(makeInitialState)` — a function reference, invoked once by React. The `handleDrop` event handler calls `drawFromBag` and `rollVariant` from inside a `setState` updater. No `Math.random` ever runs during a render body.

**Ideas to improve variety without frustration — what do you think?**
- Weight the bag against very-heavy modules (`waterTank` mass 9, `crate` mass 6) when the stack is already tall and tippy, so the game doesn't feel cruel right when the player is doing well.
- Conversely, *guarantee* a chaos module appears once per bag (currently each is just one of 21 — you might go 15 normal pieces before a chaos one). Reserve a slot.
- Widen `hueShift` magnitude on neutral-color modules (water tank, crate) since they currently look near-identical between spawns; clamp tighter on already-vivid ones (cross, billboard) where shifts can clash.
- Let `rotationZ` scale with module aspect ratio — tilting a tall narrow tower 7° looks dramatic, tilting a wide plank 7° barely registers. Bigger rotation budget for stockier pieces.
- Add a "preview" of the *next* module in the corner (peek the bag) so players can plan ahead — variety stays high but predictability rises.
- Optional "calm mode" toggle that disables `rotationZ` entirely, for players who find the tilt at spawn too punishing.

## Chaos Modules

Six "special" modules now sit alongside the 15 plain scaffolding pieces, designed to break the rhythm and create unstable, funny stacks:

| ID | Label | What makes it chaotic |
|---|---|---|
| `tinyHouse` | Tiny House | House body offset right of its scaffold base; slanted roof + offset chimney shift COM unpredictably |
| `waterTank` | Water Tank | Mass 9 (vs ~3-5 typical) with a giant tank perched on splayed legs — extremely top-heavy and tippy |
| `hangingBucket` | Hanging Bucket | A second compound body dangles from the top beam via `usePointToPointConstraint`; bucket swings after landing and yanks the gantry sideways |
| `crane` | Crane Arm | Hard asymmetry: long arm + counterweight + diagonal brace, plus a hook on a chain that swings independently as a constraint-linked child |
| `crookedTower` | Crooked Tower | Two posts of different heights connected by a slanted beam with a heavy block welded off-center |
| `billboard` | Billboard | Sign panel offset way to the right of its support posts — visually pretty, mechanically a tipping hazard |

**Implementation notes:**
- Module schema gained an optional `attachments: [{ anchor, childAnchor, shapes, mass, color }]` field. Each attachment becomes a separate compound body in `DroppedPiece` linked via `usePointToPointConstraint`, with low angular damping (0.35) so it visibly swings before settling.
- During the swing/aim phase, attachments render as visual-only nested groups at their rest position (no physics). The moment the player drops, real physics + constraint take over.
- `Scene` now steps the module cycle by +8 (coprime with 21) so all modules still rotate without immediate repeats.

**Most interesting in play:**
- **`hangingBucket`** is the clearest physics-toy moment — the bucket pendulum continues swinging after the gantry lands, gently rocking whatever is below.
- **`crane`** combines a constraint-linked hook *and* extreme asymmetry — placement matters because the long arm can clip neighbours mid-fall.
- **`waterTank`** is the most chaotic in stacking terms: its high mass + high COM means landing slightly off-center will tip it spectacularly.

**Which ones should be exaggerated further — what do you think?**
- Should the hanging bucket's chain be longer, with weaker damping, so it swings violently for several seconds?
- Should the crane's arm be even longer (8+ units) with a heavier hook, turning each placement into a juggling problem?
- Should the water tank "slosh" — a smaller secondary body inside the tank linked by a soft constraint to simulate liquid mass shifting?
- Should the tiny house gain animated occupants (a tiny figure that bobbles), or a flag on a flexible pole?
- Should we add a "wrecking ball" module that spawns swinging and damages the stack on contact?

## Scaffolding Identity Fix

The first pass at modules read as "random colored rectangles stacked together" — a wide plank, a tall column, a crate, etc. were each a single solid box with no visual indication that they belonged to the same world.

**The new rule (enforced across all 15 modules):**

> Every module = **scaffold structural base** (vertical posts, horizontal cross-beams, or diagonal X-braces) **+ a distinguishing add-on** (plank, deck, rung).

Structural elements use `module.color` (saturated). Add-ons override with a lighter accent color (`color` per shape) so the deck/plank visually pops out from its scaffold support. Diagonal braces use the new `rotation: [0, 0, angleZ]` field on shape definitions; this propagates to both the cannon compound body and the Three.js group.

**Updated modules (label changes + structural additions):**

| ID | New label | What was added |
|---|---|---|
| widePlank | **Walking Plank** | added two short scaffold posts under the plank |
| narrowTower | **Tower Post** | added top + bottom cross-bars |
| scaffoldFrame | Scaffold Frame | added diagonal cross brace |
| tBar | **T-Support** | added vertical post + foot under the deck |
| lShape | **Corner Frame** | added diagonal corner brace |
| doubleBeam | **Twin Rail** | added end posts connecting the two beams |
| platformLegs | **Work Platform** | added X-brace between the legs |
| crate | **Tool Crate** | hollowed into a frame + X cross-brace inside |
| ladder | Ladder | (already canonical scaffold) — accent rungs kept |
| offsetBrace | **Diagonal Brace** | added rotated diagonal connector between beams |
| wideFrame | Wide Frame | added X-brace inside |
| cross | **X-Brace** | now true diagonals (not horizontal+vertical) + center hub |
| stairSteps | **Step Frame** | added small scaffold posts under each step |
| doublePlatform | **Bi-Level Deck** | added connecting posts between the two levels |
| pyramid | **Pyramid Tower** | added scaffold posts between each level |

**Implementation touches** (existing system kept intact):
- `OutlinedBox` and `ModuleRenderer` now accept `rotation`.
- New `modules/toCannonShapes.js` shared helper passes rotation through to cannon-es.
- `SwingingPiece` and `DroppedPiece` import the shared helper instead of duplicating the conversion.

**Push the theme further — what do you think?**
- Standardize on a steel-gray frame color (e.g. `#475569`) for *all* structural posts/beams, leaving accent colors only for the planks. This would make modules read as a unified scaffold *kit* rather than 15 themed objects.
- Add tiny "bolt" details — small dark squares at joint intersections — to sell the construction aesthetic.
- Use cylinder shapes for poles where it would look more like real scaffolding tubing.
- Add a few "broken" or unfinished modules (missing a brace, a dangling plank) to lean into the chaos.
- Introduce occasional themed add-ons (a bucket on the platform, a sign on the frame, a tarp draped over a beam) for personality — only render visually, kept as fixed compound shapes for physics.

## Module System

15 unique scaffolding modules live in `frontend/src/modules/definitions.js`. Each defines a `shapes` array of `{ args: [w,h,d], offset: [x,y,z], color? }` entries that drive both the Three.js visuals (via `OutlinedBox` + `ModuleRenderer`) and the cannon-es compound physics body (args halved to half-extents). Modules cycle in a fixed non-repeating order (step +7 mod 15) so all 15 appear before any repeats.

| # | ID | Label | Shapes | Mass | Color |
|---|-----|-------|--------|------|-------|
| 0 | widePlank | Wide Plank | 1 box | 3 | orange |
| 1 | narrowTower | Narrow Tower | 1 tall box | 2 | yellow |
| 2 | scaffoldFrame | Scaffold Frame | 4 bars (hollow rect) | 5 | violet |
| 3 | tBar | T-Bar | crossbar + post | 3.5 | sky blue |
| 4 | lShape | L-Shape | vertical + horiz base | 3 | pink |
| 5 | doubleBeam | Double Beam | 2 parallel beams | 4 | green |
| 6 | platformLegs | Platform + Legs | top platform + 2 legs | 4.5 | amber |
| 7 | crate | Crate | 1 squat box | 6 | hot pink |
| 8 | ladder | Ladder | 2 rails + 3 rungs | 4 | teal |
| 9 | offsetBrace | Offset Brace | 2 offset beams + connector | 3 | lime |
| 10 | wideFrame | Wide Frame | 4 bars extra wide | 6 | purple |
| 11 | cross | Cross Brace | horizontal + vertical | 4 | red |
| 12 | stairSteps | Stair Steps | 3 boxes in staircase | 4.5 | blue |
| 13 | doublePlatform | Double Platform | 2 offset platforms | 4 | gold |
| 14 | pyramid | Pyramid Base | 3 bars wide-to-narrow | 5 | coral |

**Ideas to make modules more chaotic/fun — what do you think?**
- Add rotated shapes within modules (diagonal braces, angled planks) using the `rotation` field on cannon compound shapes
- Give some modules a very high or very low mass to create surprising physics moments
- Add a rare "exploding" module that applies an impulse on contact
- Introduce circular/cylinder shapes (barrels, poles) for rounder collision profiles
- Add modules with intentional overhangs that make balancing feel precarious

## Core Loop Implemented

The core gameplay loop is working:

- **Swing**: `SwingingPiece` mounts as a `Kinematic` cannon body. Each frame, `useFrame` advances a time accumulator and drives the body's X position with `api.position.set(sin(t) * amplitude, y, 0)`. Because it's kinematic, gravity is ignored entirely — the body is position-controlled, not force-controlled.
- **Drop**: A `keydown` listener on `window` watches for `Space`. On press, it captures `xRef.current` (the live X from the last frame) and calls `onDrop(x)` in `Scene`. `Scene` appends a new entry to the `pieces` array and changes the `key` on `SwingingPiece`, which unmounts the kinematic body and mounts a fresh `DroppedPiece` — a standard dynamic body with mass=1 that immediately falls under gravity.
- **Repeat**: The new `SwingingPiece` mounts at an incremented Y (previous height + piece height), starts its sine wave from t=0, and waits for the next Space press.

**Suggestions to improve responsiveness:**
- Reduce the sine `SPEED` constant while keeping `AMPLITUDE` the same — gives more time at the extremes and makes precise drops feel easier.
- Add a brief visual flash or squash-and-stretch on the dropped piece to confirm the input registered immediately.
- Track the piece's resting Y via a physics subscription and use that as the next spawn height instead of a fixed increment — prevents the swinger from spawning inside a tilted stack.
- Consider a touch/click fallback so mobile users can play without a keyboard.

## Commands

**Backend** (from `backend/`, venv at `backend/venv/`):
```bash
source venv/Scripts/activate            # Git Bash on Windows
uvicorn app.main:app --reload --port 8001   # dev server on :8001 (8000 often reserved by Hyper-V on Windows)
pip install -r requirements.txt         # after editing requirements
```

**Frontend** (from `frontend/`):
```bash
npm run dev                             # dev server on :5173
npm run build                           # production build -> dist/
npm run lint                            # eslint
```

**Migrations (Aerich)** — not yet initialized. Schema currently auto-generates via `generate_schemas=True` in `app/main.py`. First-time setup:
```bash
cd backend
aerich init -t app.config.TORTOISE_ORM
aerich init-db
# subsequent model changes:
aerich migrate && aerich upgrade
```
When switching to Aerich, remove or disable `generate_schemas=True` in `app/main.py` to avoid drift.

No test suite exists yet.

## Architecture

Two independent apps, connected only over HTTP:

- **`backend/`** — FastAPI app. Entrypoint `app/main.py` wires CORS (allows `localhost:5173`), mounts routers from `app/routers/`, and calls `register_tortoise(...)` to bind Tortoise ORM to the app lifecycle. DB config lives in `app/config.py`, which reads `DATABASE_URL` from `backend/.env` (default: `sqlite://db.sqlite3`). Models in `app/models.py` are registered through the `TORTOISE_ORM["apps"]["models"]["models"]` list — new model modules must be added there, alongside `aerich.models`.

- **`frontend/`** — Vite + React. `vite.config.js` proxies `/api/*` to `http://localhost:8000`, so frontend code should call `fetch('/api/...')` with no host — this keeps dev and prod URL handling identical as long as prod serves the API under `/api`. The homepage is `src/App.jsx`.

**Adding a backend endpoint**: create a new module under `app/routers/`, define an `APIRouter`, and register it in `app/main.py` via `app.include_router(...)`. The `/api` prefix is set per-router (see `homepage.py`), not globally.

**Switching DB**: change `DATABASE_URL` in `backend/.env` (e.g., `postgres://...`) and add the matching driver (`asyncpg`) to `requirements.txt`. No code changes needed — Tortoise picks the dialect from the URL.
