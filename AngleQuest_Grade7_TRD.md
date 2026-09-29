# AngleQuest — Grade 7 · Types of Angles
## Technical Requirements Document

**Companion to:** `AngleQuest_Grade7_PRD.md`
**Clone source used for this build:** `working-backwards-grade7-main` ("Working Backwards Quest," Grade 7) — supplied by the requester in place of the default `G2-Money-Money-main`, per this blueprint's `{{SPECIAL_INSTRUCTIONS}}` provision. **Used for UI/UX, layout and viewport conventions only** — see §1 for exactly what was and wasn't carried forward, and PRD §11d for the reasoning.

---

## 1. Reference Analysis Notes (actual inspection of the supplied repo)

The clone source was extracted and read file-by-file before writing this TRD. Findings, checked against this blueprint's standing gotcha list plus what was actually found:

1. **No dead/duplicate `src/features/*` folder found.** The repo has a single, consistently-imported component tree (`src/components/`, `src/stages/`, `src/utils/`, `src/mathData.js`). Nothing to avoid replicating on this front.
2. **No hardcoded `storyPanel >= 3` bug found, but the *reason* matters.** This repo doesn't use the blueprint's global `useReducer`/`storyPanel` state at all — `StoryPhase.jsx` owns its own `slideIdx` state internally and already derives its "last slide" check from `STORY_SLIDES.length - 1`, and it has **8** slides, not 4. AngleQuest's `StoryPhase.jsx` **must** follow the same dynamic pattern (`STORY_PANELS.length - 1`), sized to **6** panels (PRD §7.2) — a literal `>= 3` or `>= 5` would be exactly the stale-magic-number bug this checklist warns about, so it is called out explicitly here even though the reference itself didn't exhibit it.
3. **Confirmed: question generation is fully procedural, called live per question — not a static hand-written array.** `mathData.js` exports `makeQuestion(worldIndex)`, which every world's `PracticeQuiz` component calls fresh each time a new question is needed (see `useEffect` on `[qIndex, worldIndex]` in `PracticePhase.jsx`). AngleQuest's `data/questionBank.js` follows this exact runtime pattern (§6.3) rather than shipping one static baked array of 100 objects — "procedurally generated" is implemented as "generate-on-demand from per-world template functions," which is also what makes the ≥300-run stress test in §9 meaningful (it is testing the generator, not a fixed dataset).
4. **Confirmed and must be fixed: viewport-clipping bug, present in the exact form this checklist warns about.** `body`/`.app-container` are pinned to `height: 100vh; max-height: 100vh` (not `100dvh`), and the content area gets a **hardcoded `pt-12`** class whenever the phase isn't `intro`, rather than a measured header height. On mobile browsers with dynamic chrome (address bar show/hide), this is exactly the clipping bug described in this blueprint's standing gotcha list. **Fix proactively in this build**: `100dvh` on `body`/`.app-container`, and a `useViewport`/`ResizeObserver`-measured header height fed into a CSS custom property (`--header-h`) that `main`'s padding-top reads, replacing the hardcoded `pt-12`.
5. **No leftover branding strings found** — `index.html`'s `<title>`, `og:title`, and `README.md` all consistently say "Working Backwards Quest · Grade 7" with no stale product name from an earlier build. Confirm the same discipline for AngleQuest before delivery (title, meta tags, README, and the in-app `CelebrationScreen` copy all say "AngleQuest" / "Types of Angles," nowhere "Working Backwards" or "MoneyQuest").
6. **New finding, not on the standing checklist — must be fixed:** `src/utils/audio.js` contains a working `speakFallback()` that calls the browser's `speechSynthesis` API whenever both the static `audioMap` and the live ElevenLabs fetch fail (confirmed in code and in the repo's own `README.md`, which documents "falls back to browser speech if that fails"). **This directly contradicts this blueprint's fixed Section A.4 rule** ("No browser Web Speech API fallback, ever — if audio is unavailable, narration silently skips"). AngleQuest's `audio.js` removes `speakFallback`, `pickVoice`, and the `speechSynthesis` branch entirely; on a failed fetch, `narrate()` simply resolves and moves to the next segment.
7. **New finding — accessibility gap to close, not carry forward:** the reference's interactive `SimActivities.jsx` has no `<input type="range">` sliders (all "drag" interactions are actually button-driven already, which is good) but has essentially no `aria-label`s and only two `onKeyDown` handlers in the whole file (both just "Enter submits"). AngleQuest's 4 Simulate stations add explicit `aria-label`s to every interactive control and keyboard step-buttons per §7's fixed contract, since Section A's accessibility requirement is not optional.
8. **Architecture gap (expected, not a "bug"):** this reference predates the current fixed product standard in several structural ways — `useState`-only (no `useReducer`/action set), 3 stations × 3 activities instead of the 4-station archetype heuristic, a single continuous 10-question/3-lives quiz instead of 4 Practice modes, no `badgeEngine.js`/boss-battle modal, and a flat `stages/`+`utils/`+`mathData.js` layout instead of `phases/`+`config/`+`data/`. Per PRD §11d, this build takes the reference's **visual system and layout only** and implements the standard fixed architecture below for everything else.

## 2. Tech Stack

Per Section 2.1 of this blueprint (the current fixed standard), **not** the reference's older `package.json` (React 18, no Framer Motion, no lucide-react):

```json
{
  "dependencies": {
    "framer-motion": "^12.42.0",
    "lucide-react": "^1.22.0",
    "react": "^19.2.7",
    "react-dom": "^19.2.7",
    "canvas-confetti": "^1.9.4"
  },
  "devDependencies": {
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.2",
    "autoprefixer": "^10.5.2",
    "dotenv": "^17.4.2",
    "node-fetch": "^3.3.2",
    "oxlint": "^1.69.0",
    "postcss": "^8.5.16",
    "tailwindcss": "^3.4.4",
    "vite": "^8.1.0"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "generate-audio": "node scripts/generate_audio.js",
    "clean-audio": "node scripts/clean_audio.js",
    "lint": "oxlint",
    "preview": "vite preview"
  }
}
```

`canvas-confetti` is kept as an addition on top of the fixed baseline — it's a small, topic-agnostic reference improvement worth carrying forward (used on Reflect-completion and the Boss-victory moment). `vite.config.js` (`base: '/'`), `tailwind.config.js`, `postcss.config.js`, `vercel.json` — reuse as-is from the fixed baseline.

## 3. Folder Structure

```
angle-quest-grade7/
├── public/assets/{audio/, story/}
├── scripts/
│   ├── generate_audio.js         # MODIFY: new `phrases` array (§8)
│   └── clean_audio.js            # reuse as-is
├── src/
│   ├── assets/story/             # story_1.png ... story_6.png (1024×1024, §11)
│   ├── components/
│   │   ├── IntroScreen.jsx/.css  # MODIFY: AngleQuest title/copy
│   │   ├── ProgressMap.jsx/.css  # reuse as-is (rename from reference's TopNav pattern)
│   │   ├── shared/
│   │   │   ├── Mascot.jsx/.css              # NEW content: Vertex the Robot (reuse component shape)
│   │   │   ├── FeedbackOverlay.jsx/.css     # reuse as-is (reference's correct/wrong popup pattern)
│   │   │   ├── FloatingNumbers.jsx/.css     # reskin: angle symbols/degree marks (reuse reference's BgSymbols pattern)
│   │   │   └── AngleVisual.jsx              # NEW: replaces reference's FlowDiagram.jsx (§5.4)
│   │   ├── gamification/
│   │   │   ├── KingdomMap.jsx/.css  # reuse as-is — world-select grid (reference's PracticeWorldSelect pattern, generalized)
│   │   │   └── StarRating.jsx       # reuse as-is
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx/.css  # MODIFY: imports AngleVisual instead of FlowDiagram
│   │   │   └── BossBattleModal.jsx/.css   # NEW build (reference has no boss-battle modal — §9)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx/.css    # MODIFY: content only (PRD §7.1)
│   │   │   ├── StoryPhase.jsx/.css     # MODIFY: 6-panel dynamic logic (§1.2)
│   │   │   ├── SimulatePhase.jsx/.css  # MODIFY: 4 station imports/labels (§7)
│   │   │   ├── PlayPhase.jsx/.css      # reuse as-is (logic unchanged; 4-mode system, §9)
│   │   │   └── ReflectPhase.jsx/.css   # MODIFY: 3 new recap questions + copy (PRD §7.5)
│   │   └── simulations/
│   │       ├── AngleOMeter.jsx           # NEW — Concept Discovery Lab
│   │       ├── MatchTheBlueprint.jsx     # NEW — Build-to-Target Challenge
│   │       ├── WireTheRooftopHub.jsx     # NEW — Multi-Step/Composite Construction
│   │       ├── InspectTheBlueprint.jsx   # NEW — Error-Detective
│   │       └── Stations.css              # MODIFY: extend with angle-diagram visual classes
│   ├── config/
│   │   ├── worlds.config.js       # MODIFY: 10 angle-themed worlds (PRD §8)
│   │   ├── characters.config.js   # MODIFY: Priya / Rayyan / Vertex (PRD §7.6)
│   │   └── audio.config.js        # reuse as-is
│   ├── core/hooks/useViewport.js  # reuse as-is + drives the §1.4 header-height fix
│   ├── hooks/useAudio.js          # reuse as-is
│   ├── data/
│   │   ├── storyContent.js        # MODIFY: 6 story panels
│   │   └── questionBank.js        # MODIFY: 10 per-world generator functions (§6.3)
│   ├── utils/
│   │   ├── audio.js               # MODIFY: remove browser speechSynthesis fallback entirely (§1.6)
│   │   ├── audioMap.js            # auto-generated — do not hand-edit
│   │   ├── narration.js           # MODIFY: topic-specific phase scripts, fixed function names (§8)
│   │   ├── badgeEngine.js         # MODIFY: relabelled badges (PRD §9), same trigger logic
│   │   ├── scoring.js             # reuse as-is
│   │   ├── shuffle.js             # reuse as-is
│   │   └── angleMath.js           # NEW: angle-classification + relationship-rule helpers (§6.2)
│   ├── styles/
│   │   ├── design-tokens.css      # MODIFY: 10 new --world-N accents only; carry reference's palette/type scale
│   │   └── globals.css            # MODIFY: apply the 100dvh + measured-header-height fix (§1.4)
│   ├── App.jsx                    # MODIFY: useReducer action set (§4); 6-panel-aware, not hardcoded
│   ├── App.css / main.jsx / index.css   # reuse as-is
├── index.html / package.json / vite.config.js / tailwind.config.js / postcss.config.js / vercel.json / .oxlintrc.json / .gitignore
└── README.md                      # MODIFY: AngleQuest-specific + art-brief for 6 story images
```

## 4. State Management (`App.jsx`)

Reuse the fixed `useReducer` action set verbatim: `SET_PHASE`, `NEXT_STORY_PANEL`, `PREV_STORY_PANEL`, `ADVANCE_SIM_STATION`, `PREV_SIM_STATION`, `COMPLETE_SIM_STATION`, `LOAD_QUESTIONS`, `ANSWER_CORRECT`, `ANSWER_INCORRECT`, `USE_HINT`, `CLEAR_FEEDBACK`, `PREV_QUESTION`, `NEXT_QUESTION`, `UNLOCK_BADGE`, `COMPLETE_PHASE`, `TOGGLE_AUDIO`, `RESET_SESSION` — this supersedes the reference's flat `useState` set (`phase`, `xp`, `worldResults`, `activeWorld`, `bestStreak`, `done`, `storySlideInfo`), which does not expose hints, boss lives, or badge unlocks at all.

**Story-panel generalisation (the one item this blueprint always asks to double-check):** `NEXT_STORY_PANEL`'s guard must read `state.storyPanel >= STORY_PANELS.length - 1` (imported constant, currently `6`), never a literal number. The 10-world / 10-question-per-world math (`Math.floor(nextQ / 10)`) is unchanged, since AngleQuest is 10×10=100 like every module.

## 5. Component Specs

### 5.1 `WonderPhase.jsx`
Content per PRD §7.1 only; component shape reused from the fixed baseline (glass-card, phase-band--wonder, feature stat box, mascot bubble, gold CTA).

### 5.2 `StoryPhase.jsx`
6 panels (PRD §7.2), each in the fixed `STORY_PANELS` shape: `{ panel, title, text, highlight, character, characterEmoji, imageBg, imageEmoji }`. Layout keeps the reference's two-column image-left/text-right pattern (stacks on mobile), dot-indicator navigation, and Back/Next footer row — all carried forward from the reference as UI/UX per PRD §6. Slide-change reporting to `ProgressMap` uses the reference's `useRef`-guarded callback pattern (§1 finding — worth keeping, prevents an effect loop) rather than an inline handler.

### 5.3 `SimulatePhase.jsx`
Sidebar-tabs + detail-pane layout carried forward from the reference (left column = 4 station tabs instead of the reference's 3-station list; right column = active station + Prev/Next Activity footer), restyled with `phase-band--simulate` cyan accent. Each tab renders exactly one of the 4 station components below via a `STATIONS` array and index-based switch, per the fixed contract. The reference's short-viewport compact-mode media query (`@media (max-height: 800px)`) is reused as-is on the Simulate card.

### 5.4 `AngleVisual.jsx` (replaces the reference's `FlowDiagram.jsx`)
```jsx
<AngleVisual type={...} data={...} compact={bool} />
```
`type` variants, each rendered as inline SVG (not the reference's Tailwind-div-based diagram, since angles need true geometric arcs/rays):
- `single` — one angle (two rays + vertex + arc + degree label), used by World 1/2 and the Concept Discovery Lab.
- `protractor` — a single angle overlaid on a semicircular protractor face with both inner/outer scale tick marks, used by World 2 and the Error-Detective "wrong scale" scenario.
- `verticalPair` — two full lines crossing at a point, all 4 angles labelled/shaded, used by World 3 and Station 3/4.
- `straightLine` — one straight line split into 2–3 angles by rays from one point, used by World 4.
- `pointRadial` — 3–5 rays from one point covering the full 360°, used by World 5 and Station 3.
- `composite` — a combination diagram (vertical pair + a straight-line ray, or a point-radial + a straight-line pair), used by Worlds 7–9 and Station 3.
`compact` shrinks stroke width/label font for inline Play-phase rendering next to the question card, matching the reference's `FlowDiagram`'s role in `PracticePhase.jsx`.

### 5.5 `ReflectPhase.jsx`
Adds a real 3-question recap quiz (PRD §7.5) ahead of the reference's scorecard-and-reflection layout, which is otherwise reused as-is (3 score cards: Total XP / Stars / Best Streak; 10-world results grid; Vertex-avatar reflection textarea with the same `minLength`-gated submit button; `canvas-confetti` burst on submit).

## 6. Data Layer

### 6.1 `config/worlds.config.js`
Ten entries in the fixed shape, populated from PRD §8:
```js
export const WORLDS = [
  { id: 0, name: 'Ray Runway', emoji: '🛫', accent: 'var(--world-0)',
    description: "Classify a single angle by its measure.",
    conceptFocus: 'classify',
    boss: { name: 'The Crooked Compass', emoji: '🧭', reward: 'Blueprint Badge' } },
  // ... id 1–9 per PRD §8 table
];
export const DISTRICTS = WORLDS.map(w => ({ id: w.id, name: w.name, icon: w.emoji, boss: w.boss }));
```

### 6.2 `utils/angleMath.js`
Pure functions shared by the question generator and all 4 Simulate stations (single source of truth for domain math):
- `classify(deg)` → `'acute' | 'right' | 'obtuse' | 'straight' | 'reflex'`, boundary-exact at 90/180.
- `cleanAngle({ pool: 'mult5' | 'whole', min, max, avoid = [] })` → a whole-number degree value from the curated pool, resampling on collision with `avoid` (boundary values, per PRD §8's clean-number rule).
- `verticalOpposite(deg)` → the equal opposite angle (identity — exists so the generator and the Simulate stations both reference one named concept, not a bare `deg` copy).
- `straightLinePartner(deg)` → `180 - deg`, throws/rejects if `deg` isn't in `(0, 180)`.
- `pointRemainder(knownDegs)` → `360 - sum(knownDegs)`, rejects if the remainder isn't a positive whole number.
- `solveLinearAngle({ coeff, constant, targetSum })` → solves `coeff·x + constant = targetSum` for `x`, rejects non-positive or non-whole solutions (feeds World 6's algebraic questions).

### 6.3 `data/questionBank.js` — procedural, per-world generator functions
Matching the reference's actual runtime pattern (§1.3), **not** a static pre-baked 100-item array: ten per-`conceptFocus` template functions plus a dispatcher.
```js
export function makeQuestion(worldIndex) { /* switch on WORLDS[worldIndex].conceptFocus, call the matching template */ }
```
Each template function:
1. Draws inputs from `cleanAngle`/`solveLinearAngle` in `angleMath.js` — never an unconstrained `Math.random()` range.
2. Produces exactly 4 options: 1 correct + 3 distractors modelling **real misconceptions** — e.g. for straight-line-sum questions, a distractor at `90 - correct-input` (complement confusion), one at `360 - sum` (point-sum confusion), one at the given angle unchanged (forgot to subtract at all).
3. Fills `explanation`, `hint1` (names which rule applies), `hint2` (shows the arithmetic step), and `visualData` (the `AngleVisual` `type`+`data` payload for that question).
Every generated question conforms to the fixed schema:
```js
{
  id: Number, districtId: Number, category: String, visual: String,
  questionText: String, options: [String], correctAnswer: String,
  explanation: String, hint1: String, hint2: String, visualData: Object,
}
```
`DISTRICTS` (derived from `WORLDS`, §6.1) is exported unchanged so `PlayPhase.jsx`'s existing import keeps working.

### 6.4 `data/storyContent.js`
`STORY_PANELS`, length 6, per PRD §7.2, fixed shape `{ panel, title, text, highlight, character, characterEmoji, imageBg, imageEmoji }`.

## 7. Simulate Station Specs

All 4 follow the fixed per-station contract:
```jsx
<StationComponent onComplete={fn} audioEnabled={bool} />
```
— self-contained internal state, SVG visuals themed with `design-tokens.css` variables (never hardcoded colors), a `station-success` panel with a "Complete Station ✓" CTA calling `onComplete`, and **every** slider/drag control paired with explicit keyboard-operable +/− buttons (a proactive fix over the reference — §1.7).

| Component | Archetype | Core interaction | Completion gate |
|---|---|---|---|
| `AngleOMeter.jsx` | Concept Discovery Lab | One ray on a pivot, controlled by a `<input type="range" min="0" max="360">` **and** −5/−1/+1/+5 buttons; live arc + colour + classification label. | Sweep through all 5 classification ranges once each (tracked in local state as a visited-set) + 1 confirmation MCQ. |
| `MatchTheBlueprint.jsx` | Build-to-Target Challenge | Same ray control, aimed at a hidden target angle; live numeric readout + tolerance meter + ghost-outline target overlay. | 3 rounds within ±2° (one acute target, one obtuse target, one reflex target) before "Complete Station" unlocks. |
| `WireTheRooftopHub.jsx` | Multi-Step/Composite Construction | A `pointRadial`+`straightLine` composite `AngleVisual` with 3 unlabelled angles; a numeric `<input>` (plus +/− stepper buttons) per unknown. | All 3 unknowns correct, each verified live against `angleMath.js`'s `pointRemainder`/`straightLinePartner`/`verticalOpposite` (this station specifically exercises Learning Objective 7). |
| `InspectTheBlueprint.jsx` | Error-Detective | An annotated `AngleVisual` "inspection report" with one seeded mistake, tappable regions, 3-option correction choice. | Correct 1 of 3 rotating scenarios: misread protractor scale; angles mistaken as vertically opposite when merely adjacent; straight-line-sum arithmetic slip. |

Wire all 4 into `SimulatePhase.jsx`'s `STATIONS` array and station-index render switch; tab bar, footer navigation, progress dots, and `COMPLETE_SIM_STATION`/`ADVANCE_SIM_STATION` gating logic are reused verbatim from the fixed baseline.

## 8. Audio Pipeline

Mechanics reused from the fixed baseline (cache-check `audioMap` → dynamic ElevenLabs fetch → HTML5 `Audio` playback → i+1 preloading), **with the reference's browser-`speechSynthesis` fallback removed** (§1.6) — on a failed fetch, narration silently skips per Section A.4, full stop.

`utils/narration.js` keeps the fixed exported function-name set so no calling code changes: `wonderNarration`, `storyNarration(panel)`, `simStationIntro(stationIdx)`, `playQuestionNarration`, `playCorrectNarration`, `playWrongNarration`, `playHint1Narration`, `playHint2Narration`, `districtCompleteNarration`, `bossStartNarration`, `bossWinNarration`, `reflectNarration`, `reflectCompleteNarration` — this supersedes the reference's own differently-named set (`getStoryNarration`, `simulateIntro`, `practiceCorrectNarration`, etc., and its complete absence of hint/boss functions, since the reference has neither hints nor a boss modal).

`scripts/generate_audio.js`'s `phrases` array is rewritten with the module's actual copy, applying PRD §10's full-word term list (degrees, angle-letter spacing, full classification-term names, "vertically opposite angles," "protractor"). After content lock: `npm run generate-audio` then `npm run clean-audio`.

## 9. Gamification Logic

`utils/scoring.js` (`calcXP`, `calcStars`) — reuse formulas as-is. `utils/badgeEngine.js` — reuse `checkBadges(state)` trigger logic as-is; only the `BADGES` array's display strings change, per PRD §9. `BossBattleModal.jsx` is a genuinely new component for this build (the reference has no separate boss encounter — running out of lives in its single continuous quiz just ends that attempt); build it to the fixed spec (5 questions, 3 lives, themed boss name + reward per PRD §8's world table), reusing the reference's popup/overlay visual language (centred glass modal, correct/wrong colour states, shake animation on wrong answer) for consistency with the rest of the UI.

## 10. Design Tokens

`styles/design-tokens.css` — carry forward the reference's core palette, `clamp()`-based fluid type scale, Fredoka One/Nunito font stack, glass-card/glass-panel recipes, `btn-gold`/`btn-secondary`, and phase-band accent colours **as-is** (this is exactly the "UI/UX reference" the requester asked for). Regenerate only the `--world-0` through `--world-9` block to match AngleQuest's 10 world themes (e.g., `--world-0: #38bdf8` for Ray Runway's sky-blue, `--world-9: #f472b6` for Opening Day Showcase's ribbon-pink, etc. — final palette finalised during build to keep sufficient contrast against the cosmic-purple background). Apply the `100dvh` + measured-header-height fix from §1.4 inside `globals.css`, replacing the reference's `100vh` + hardcoded `pt-12`.

## 11. Build, QA, and Delivery

1. **Question bank stress test** — ≥300 randomized generations per world (3,000+ total; blueprint's fixed floor is ≥300 runs / 30,000 questions module-wide for a 100-item-bank product, scaled here to the generator's actual call volume) — assert no duplicate options, no invalid/out-of-range degree values, no malformed/`NaN`/`undefined` fields, and correct behaviour of the clean-number and boundary-avoidance rules (PRD §8).
2. **Audio parity check** — every string passed to a narration helper has an exact match in `audioMap.js`, or is intentionally dynamic (procedurally-varying angle values).
3. **Full user-journey walkthrough** — Wonder → Story (all 6 panels navigate correctly, forward and back) → Simulate (all 4 stations completable, tab-gating correct, keyboard-only pass) → Practice (World Map, all 4 modes reachable, Boss Battle winnable, all 8 badges unlockable) → Reflect (3 new recap questions render and score correctly, scorecard accurate) — zero console/page errors.
4. **Production build check** — `npm install && npm run build` succeeds from a clean extract.
5. **Accessibility spot-check** — enlarged Simulate/Play fonts and touch targets present; angle-type visual aids carry text labels (not colour-only, since acute/obtuse/reflex must be distinguishable without relying on the arc's colour alone); every slider has keyboard equivalents (§1.7 fix); protractor-reading question in World 2/Station 4 is legible and unambiguous at both small and large viewport sizes.
6. **Angle-diagram edge cases** — `AngleVisual` renders correctly (no overlapping labels, no degenerate 0°/360°-looking arcs) at every classification boundary (exactly 90°, 180°, 270°/reflex range, near-360°) and in `composite` mode with 3–4 simultaneous unknowns.
7. **Delivery checklist** — zip excludes `node_modules/`/`dist/`; 6 story images delivered as 1024×1024 placeholders (matching the reference's actual shipped dimensions) with an art-brief README describing each panel's required scene/characters/mood; `README.md` updated to AngleQuest branding throughout (title, meta tags, celebration copy — no leftover "Working Backwards" strings, §1.5); `.env.local.example` documents `VITE_ELEVENLABS_API_KEY` with no real key committed.

## 12. Risks

- **SVG layout complexity at extreme angle values.** `composite`-type diagrams with 3–4 unknowns (Worlds 7–9, Station 3) risk label overlap near 0°/360°; mitigate with a minimum-angular-gap constraint inside `angleMath.js`'s generation step, resampling if any two labelled rays fall within ~15° of each other.
- **Boundary-value ambiguity in word problems** (PRD §11f) — e.g. "must be under 45°" vs. "at most 45°" — needs one house convention before World 10's generator is written, or generated distractors around a stated limit could be defensibly "correct" two ways.
- **No browser-TTS fallback means a fully offline/blocked-ElevenLabs session goes silent** rather than degrading to robotic browser speech. This is the fixed, intended behaviour per Section A.4 (not a bug), but it raises the bar on §8's audio-parity check and on pre-generating every static phrase before delivery, since dynamic fallback coverage is now zero rather than "browser TTS as a safety net."
- **Reference-to-standard architecture gap is large** (§1.8) — this build effectively writes the state machine, badge engine, boss-battle modal, and 4-mode Practice system from the fixed baseline spec rather than adapting existing reference code for those pieces, since the reference doesn't have them. Budget build time accordingly; this is not a "surgical, reuse-everything" build for game mechanics, only for the visual/layout system (PRD §6).
