# AngleQuest — Grade 7 · Types of Angles
## Product Requirements Document

**Grade:** 7 (Singapore MOE Secondary 1, G1 Mathematics track)
**Topic:** Types of Angles
**Module name:** AngleQuest
**Produced from:** `Intellia_Module_Blueprint_PRD.md` (Section A copied verbatim; Section B worked below)
**UI/UX/architecture reference used:** `working-backwards-grade7-main` ("Working Backwards Quest," Grade 7) — see §11 Assumptions for exactly how this reference was used and where it was *not* followed.

---

## 1. Overview

AngleQuest teaches Secondary 1 (Grade 7) students to identify, name, measure, and reason about angles — the classification system (acute, right, obtuse, straight, reflex) and the three foundational angle-relationship rules (vertically opposite angles, angles on a straight line, angles at a point) — through Intellia Global's standard five-phase Wonder → Story → Simulate → Practice → Reflect journey, themed around **Skyline Studio**, a junior architecture-and-engineering design studio.

## 2. Background

This is a new build in the Intellia Global module family (alongside MoneyQuest, DivisionQuest, CircleQuest, and the Grade 7 "Working Backwards Quest" reference supplied for this build). It follows the fixed five-phase / gamified architecture documented in `Intellia_Module_Blueprint_PRD.md` Section A, with all module-specific design decisions worked through Section B below.

## 3. Standards Alignment

**Source:** Singapore MOE 2020 G1 Mathematics Syllabus (Secondary One to Four), Geometry and Measurement strand, **G1. Angles, triangles and quadrilaterals**, Secondary 1 content:

- **1.1** right, acute, obtuse and reflex angles
- **1.2** vertically opposite angles, angles on a straight line and angles at a point
- **1.3** angles formed by two parallel lines and a transversal: corresponding angles, alternate angles, interior angles

**In scope for this module (tested in the 100-question bank):** 1.1 and 1.2 in full, plus the "straight angle" (180°) as an explicit sixth-not-quite classification, bundled with 1.1 because it is the direct visual consequence of "angles on a straight line" (1.2) and is conventionally taught alongside the four named types. *(Flagged for confirmation — see §11b.)*

**Scoped OUT — narrative/conceptual bridge only, not tested:** 1.3 (parallel lines and a transversal). Mirroring how CircleQuest treated circumference as a bridge into area-of-circle rather than a tested skill, AngleQuest treats "what happens when a third line crosses two others" as a one-line teaser inside the Story phase's final panel and, optionally, the Reflect-phase closing line — never as a Simulate station or a bank question. This keeps the question bank tightly matched to 1.1–1.2 and leaves 1.3 as a clean seed for a future module (see §11c).

**Prerequisite knowledge already covered in Primary school (confirmed via MOE P5 syllabus/handbooks):** students already know how to name an angle with notation (∠ABC or a letter/variable), measure and draw angles with a protractor, and use angles-on-a-straight-line / angles-at-a-point / vertically-opposite *numerically* (find one missing angle in a diagram with the numbers already given). Notably, **the Primary syllabus explicitly excludes the terms "acute," "obtuse," and "reflex"** — so the classification vocabulary itself is genuinely new content at Secondary 1, even though angle measurement is not. This is the single most important scoping fact for this module: **AngleQuest's job is to (a) formalise the naming/classification system for the first time, and (b) re-apply the already-familiar relationship rules using algebraic/unknown-angle reasoning (finding *x*, not just a bare number) rather than re-teaching the rules from zero.**

**Domain-specific conventions (Standards Alignment call-outs):**
- Angle classification boundaries used throughout: acute (0° < x < 90°), right (x = 90°), obtuse (90° < x < 180°), straight (x = 180°), reflex (180° < x < 360°). A full/complete turn (360°) is mentioned narratively (it is *why* angles at a point sum to 360°) but is not tested as its own classification option, since MOE's own list does not name it.
- Standard angle notation: three-letter form with the vertex in the middle (∠ABC, vertex B) or a single variable/letter (∠a, x°). Both must be spoken in full by narration (see §9).
- A documented, common Secondary 1 error (confirmed against school protractor-teaching material) is **reading the wrong scale on a protractor** (inner vs. outer scale) — this becomes the seeded mistake in the Error-Detective Simulate station (§7).

## 4. Learning Objectives

By the end of this module, a student should be able to:

1. **Classify** an angle as acute, right, obtuse, straight, or reflex from its measure or from a diagram.
2. **Estimate and read** an angle's measure from a protractor-style diagram, including correctly choosing between the inner and outer scale.
3. **Apply** the vertically opposite angles property (two intersecting lines) to find an unknown angle.
4. **Apply** the property that angles on a straight line sum to 180° to find an unknown angle.
5. **Apply** the property that angles at a point sum to 360° to find an unknown angle.
6. **Reason and compare:** solve for an unknown when angles are given as algebraic expressions (e.g., "∠a and 3∠a are vertically opposite — find ∠a and classify it"), combining classification with relationship reasoning.
7. **Solve composite, multi-step diagrams** that combine two or more of the three relationship rules to find several unknown angles in a single figure.
8. **Apply** angle classification and angle-relationship reasoning to real-world contexts (road junctions, roof trusses, ramps, clock hands, kite frames, sports courts) and justify an answer using correct angle notation.

This ordering (recall → single-step application → comparison/reasoning → composite/multi-step → real-world) drives the world sequencing in §8.

## 5. Inherited Standards (Section A — copied as-is)

- **Five-Phase Architecture:** Wonder → Story → Simulate → Play/Practice → Reflect.
- **Gamification:** XP per question (attempts, hints, streak); Stars 0–3 per world (9–10✓=3★, 7–8=2★, 5–6=1★, below=0★); continuous streak tracking; 8 fixed-trigger badges (relabelled, §9); Boss Battles (5 questions, 3 lives, one per world, 10 total).
- **Practice Modes:** Guided Practice (5Q, hints, untimed), Independent Practice (10Q, no hints, untimed), Timed Challenge (8Q, 60s), Boss Battle (5Q, 3 lives).
- **Audio pipeline:** ElevenLabs "Alice" only (voice `Xb7hH8MSUJpSbSDYk0k2`, model `eleven_multilingual_v2`), 6 style presets, pre-generated static mp3s + dynamic fallback for procedurally-varying text, **no browser Web-Speech-API fallback ever**, 1:1 spoken/on-screen parity, full-word narration of every symbol/notation.
- **Question bank:** 10 worlds × 10 questions = 100, procedurally generated, ≥300-run QA stress test, fixed schema (`id, districtId, category, visual, questionText, options[4], correctAnswer, explanation, hint1, hint2, visualData`), World 9 = mixed-review grand finale.
- **Stack & standards:** React/Vite/Tailwind/Framer Motion, `design-tokens.css` palette, Fredoka One/Nunito fonts, enlarged fonts/touch-targets in Simulate & Play, surgical reuse, zip delivery with art-brief README.

## 6. Enhancement / Special Instructions Applied

The requester supplied `working-backwards-grade7-main.zip` ("Working Backwards Quest," an existing Grade 7 module) with the instruction to use it **as the UI/UX, layout, and viewport reference**. This blueprint's own provision for a non-default clone source (`{{SPECIAL_INSTRUCTIONS}}`: "target repo/reference to clone from is Y instead of the default") applies here. Concretely, AngleQuest adopts from that reference:

- Its **entire visual design language**: cosmic-purple gradient background, glass-morphism cards, phase-band accent colours per phase, gold gradient CTA buttons, Fredoka One display type + Nunito body type, the floating background-symbols motif, the capsule TopNav with numbered phase pills, and the `clamp()`-based fluid type/spacing scale in `design-tokens.css`.
- Its **layout conventions and breakpoints**: two-column Story slide layout (image left / text right on `md:` and above, stacked on mobile), sidebar-tabs + detail-pane Simulate layout, 2×2 option-button grid in quizzes, dot-indicator slide navigation, and its short-viewport compact-mode media query pattern for the Simulate card.
- Its **componentised "tiny UI kit"** approach inside domain visual/interactive components (small reusable `Panel` / `Node` / labelled-chip / message-banner / gold-button primitives) rather than one monolithic screen.

AngleQuest does **not** adopt this reference's simplified *game-mechanics* architecture (single continuous 10-question/3-lives quiz per world, 3 stations × 3 activities, `useState`-only state, no badges/boss-battle modal, browser-speech fallback) — those are superseded by the fixed, current product standard in Section A above, which this blueprint declares invariant regardless of topic. See §11d for the full reasoning and the explicit confirmation flag.

Also carried forward from the reference (these are genuinely good, topic-agnostic fixes worth keeping regardless of clone source): its `canvas-confetti` micro-celebration on Reflect completion, and its pattern of keeping a `slideChangeRef` to avoid an effect-loop when reporting story-slide progress up to `TopNav`.

## 7. Five-Phase Journey — Module Detail

### 7.1 Wonder
Single hook screen. **"Why Did the Ramp Fail Inspection?"** — a skater-ramp at Skyline Studio's rooftop lot was rejected by the city inspector because its incline "didn't look right," and nobody on the team could say *why* in numbers. Feature stat box shows the ramp's angle (58°) next to the city's minimum-safety angle (45°) with a visual mismatch. Mascot (Vertex, §7.6) bubble: *"What if every shape in this city is secretly made of angles — and we just haven't learned to read them yet?"* CTA → Explore the Story.

### 7.2 Story — 6 panels
Panel count is **6**, not the reference's default 4, because the topic genuinely needs staged build-up across four distinct rules (classification + three separate relationship properties) rather than one formula — matching the blueprint's exception clause in §B.4. **This count must be carried into the TRD as an explicit constant**, since the reference's `App.jsx`-equivalent has historically hard-coded a 4-panel assumption (see TRD §1).

| # | Title | Concept delivered | Narrative beat |
|---|---|---|---|
| 1 | The Skyline Has a Secret | Hook / setting | Priya and Rayyan, junior interns at Skyline Studio, are handed the failed-ramp blueprint by Vertex and told every fix in the city starts with reading angles correctly. |
| 2 | The Angle Family Portrait | Classification: acute, right, obtuse, straight, reflex | Vertex projects five glowing angle shapes around the studio (a kite's tip, a door frame, a leaning support beam, a flat walkway, a boomerang-shaped ramp) and names each type by its degree range. |
| 3 | Two Cables Cross | Vertically opposite angles | Two suspension cables on the pedestrian bridge cross at one point; Vertex shows the angles directly across from each other are always equal, no measuring needed. |
| 4 | The Straight Support Beam | Angles on a straight line = 180° | A horizontal roof beam is split by a diagonal strut into two angles; Priya and Rayyan discover the two always add to 180° — a "half-turn." |
| 5 | The Rooftop Cable Hub | Angles at a point = 360° | Four solar-panel cables radiate from one rooftop junction; the angles all the way around always add to 360° — a "full turn." |
| 6 | Put It All Together | Composite worked example + bridge to next topic | A worked multi-step example combines two rules to fix the ramp's real angle problem. Closing beat teases: *"Next time three lines cross instead of two, a whole new set of rules appears — but that's a mystery for another day."* (narrative-only seed for 1.3, never tested — §3) |

### 7.3 Simulate — 4 stations (Four-Station Archetype Heuristic)

| # | Archetype | Name | Premise | Student manipulates | Live feedback | Completion gate |
|---|---|---|---|---|---|---|
| 1 | Concept Discovery Lab | **The Angle-O-Meter** | A single ray sweeps around a fixed vertex from a horizontal starting ray. | Slider **and** explicit −5°/−1° / +1°/+5° buttons rotating the moving ray, 0°→360°. | The angle's live degree readout, a colour-coded arc, and its classification label update in real time as the ray sweeps through each named range. | Student must sweep through all 5 classification ranges at least once, then answer 1 confirmation question ("What type is a 200° angle?"). |
| 2 | Build-to-Target Challenge | **Match the Blueprint** | A city blueprint calls for a specific angle (e.g., "Build a 130° roof truss support"). | Same ray + slider/keyboard-button control as Station 1, now aimed at a hidden target. | Live numeric readout, a "getting warmer" tolerance bar, and the target ghost-outline overlaid for comparison. | Match within ±2° for 3 rounds of increasing target variety (one acute, one obtuse, one reflex target) before "Complete Station" unlocks. |
| 3 | Multi-Step / Composite Construction Challenge | **Wire the Rooftop Hub** | The rooftop cable hub from Story Panel 5 has 3 unlabelled cable angles (x, y, z) around one point, with one straight-line pair also present. | Numeric input / dial per unknown angle. | Each correctly solved angle "snaps" into the live diagram and glows green; the diagram visually updates as each is filled in, showing the remaining unknowns shrink. | All 3 unknowns solved correctly using vertically-opposite + point-sum + straight-line reasoning together (this station specifically targets Learning Objective 7, the module's most advanced). |
| 4 | Error-Detective | **Inspect the Blueprint** | A junior teammate's "site inspection report" contains one seeded mistake. | Tap the flawed angle/step in the annotated diagram, then choose the correction from 3 options. | Wrong taps shake and greys out; the correct tap highlights gold and reveals a one-line explanation. | Correct the mistake in 1 of 3 rotating scenarios (misread protractor scale; mistaken-for-vertically-opposite pair; straight-line sum arithmetic error — this reinforces the module's most common real misconception). |

All four are self-contained (`onComplete` callback only, no dependency on global state beyond that), SVG-based and themed with `design-tokens.css` variables, and every slider exposes keyboard-operable ± buttons per the fixed contract (TRD §3.6) — the reference codebase's sliders currently lack this, so it is a proactive fix, not a carry-over.

### 7.4 Play / Practice
Reused verbatim from Section A: 10 worlds × 10 questions, 4 modes (Guided/Independent/Timed/Boss Battle), World Map with per-world star display. See §8 for the world table.

### 7.5 Reflect
Standard 3-question conceptual recap quiz (below) + results/scorecard summary (Total XP, Stars/30, Best Streak, per-world star grid) + an open reflection prompt ("Explain to Vertex, in your own words, how you can tell a reflex angle from an obtuse angle just by looking at it") mirroring the reference's Robo-avatar reflection-textarea pattern, restyled to Vertex.

**3 recap questions** (targeting the module's most-often-misunderstood concept — confirmed as the same concept the Error-Detective station targets, i.e., confusing "vertically opposite" with "merely adjacent," and straight-line-sum arithmetic slips):
1. "Two lines cross. One of the four angles formed is 65°. What is the angle directly opposite it?" (tests vertically opposite, not adjacent)
2. "A straight beam is split into two angles. One is 118°. What is the other?" (tests 180°-sum, not a common wrong total like 90° or 360°)
3. "Which of these is a reflex angle: 89°, 90°, 175°, 210°?" (tests classification boundary precision)

### 7.6 Module Identity
- **Module name:** AngleQuest
- **Theme/setting:** Skyline Studio — a junior architecture-and-engineering design internship in a growing city, repairing and building rooftop ramps, bridges, cable hubs, road junctions, and a final "Grand Tower" project. Chosen because Secondary 1 students (≈12–13 years old) support a more abstract, project-based setting than younger grades, and the setting gives every angle-relationship rule a concrete, physical anchor (a cable crossing, a beam, a hub) that stays consistent from Story through Simulate through Practice.
- **Characters (Singaporean-multicultural naming, per Section A default — no naming override was requested):** **Priya** and **Rayyan**, two Secondary 1 student interns at Skyline Studio.
- **Mascot — override of the default Tally the Owl:** **Vertex the Robot 🤖📐**, the studio's junior AI survey-bot. Justification for overriding the default (per Section A's override clause): the topic is fundamentally about measuring and naming angles, and a protractor-and-compass-themed robot mascot gives Simulate stations and narration a natural, consistent "measuring device" voice that a generic owl mascot would not.

## 8. World & Question Bank

| # | World | Emoji | conceptFocus | Description | Boss / Reward |
|---|---|---|---|---|---|
| 1 | Ray Runway | 🛫 | `classify` | Classify a single shown angle as acute, right, obtuse, straight, or reflex. | **The Crooked Compass** → *Blueprint Badge* |
| 2 | Protractor Plaza | 📐 | `read-protractor` | Read/estimate an angle's measure from a protractor-style diagram (inner vs. outer scale). | **The Scale Swapper** → *Precision Badge* |
| 3 | Mirror Junction | ✖️ | `vertical-opposite` | Two intersecting lines; find the unknown vertically opposite angle. | **Glitch Mirror** → *Reflection Badge* |
| 4 | Straight Beam Bridge | 🌉 | `straight-line-sum` | Angles on a straight line (2–3 angles); solve for the unknown so the sum is 180°. | **The Bent Beam** → *Balance Badge* |
| 5 | Rooftop Radial | ☀️ | `point-sum` | 3–4 angles around one point; solve for the unknown so the sum is 360°. | **The Loose Hub** → *Full-Turn Badge* |
| 6 | Type Detective | 🔍 | `algebraic-classify` | Angle given as an algebraic expression via one relationship rule; solve for the variable, then classify the resulting angle. | **The Disguise Artist** → *Detective Badge* |
| 7 | Cable Crossing Combo | 🔀 | `composite-vertical-straight` | Diagram combining vertically opposite + straight-line-sum; 2 unknowns, multi-step. | **Tangled Cables** → *Combo Badge* |
| 8 | Skyline Hub Challenge | 🏗️ | `composite-point-straight` | Diagram combining angles-at-a-point + straight-line-sum; 3–4 unknowns, multi-step. | **The Overloaded Hub** → *Engineer Badge* |
| 9 | Grand Tower Mix | 🗼 | `mixed-review` | Mixed-review grand finale — a random blend of every question type from Worlds 1–8. | **The Master Inspector** → *Grand Tower Badge* |
| 10 | Opening Day Showcase | 🏙️ | `real-world` | Real-world word problems (clock hands, roof trusses, ramps, kite frames, road junctions, sports courts) requiring classification + relationship reasoning in context. | **Ribbon-Cutting Rival** → *Chief Engineer Badge* |

**World 9** is the fixed mixed-review/grand-finale world per Section A. **World 10** is positioned as this module's true capstone — the real-world application tier from Learning Objective 8 — deliberately placed after the mixed-review world so the final challenge is "everything, in context" rather than "everything, decontextualised." *(Flagged for confirmation — see §11e.)*

**Sample questions (illustrative, not the full 100):**
- *World 1:* "Which type of angle is 132°?" → acute / right / **obtuse** / straight / reflex.
- *World 4:* "A straight beam is split into two angles. One angle is 47°. What is the other?" → **133°**, with distractors 43° (90-complement confusion), 90° (assumed right angle), 313° (360-sum confusion).
- *World 7:* "Two cables cross, and a straight beam meets them at the same point. One vertical angle is 72°, and it sits on a straight line with angle y. Find y." → **108°** (72° via vertically-opposite, then 180−72).
- *World 10:* "A skateboard ramp inspector requires ramps to be built between 40° and 45° from the ground. The current ramp measures 3x°, where x = 15. Does it pass inspection?" → No, 45° is the boundary and 45° is not strictly under 45°... *(exact boundary wording confirmed at build time, see §11 Standards call-out on boundary handling).*

**Clean-number generation rule** (this module's equivalent of CircleQuest's π≈22/7 switch): Worlds 1–5 draw angle measures only from a curated pool of **multiples of 5°** (mirroring realistic protractor-reading precision and avoiding ugly numbers like 87°). Worlds 6–10 allow any whole-degree value but constrain algebraic coefficients (`2x°`, `3x°`, `x° + 20°`, etc.) so that the solved variable is always a **positive whole number**, and any generated angle is resampled if it lands exactly on a classification boundary (90°, 180°, 270°, 360°) when the question specifically requires strict classification, to avoid ambiguous "is 90° acute or right" edge cases. This becomes a hard constraint in the TRD's `angleMath.js` (TRD §3.3).

## 9. Gamification Naming

| Trigger (fixed) | Badge name |
|---|---|
| First correct answer | **First Blueprint Signed ✍️** |
| 5-answer streak | **5-Beam Streak 🔥** |
| 10-answer streak | **10-Beam Power Streak ⚡** |
| All 4 Simulate stations complete | **Studio Apprentice 🛠️** |
| Any world scores 3 stars | **Master Builder ⭐** |
| Any Boss Battle won | **Site Inspector Victory 🏗️** |
| 20+ questions answered in Practice | **Blueprint Marathoner 📐** |
| Full 5-phase journey complete | **Chief Skyline Engineer 🏙️** |

## 10. Audio & Narration Content Rules

Topic-specific terms that must always be spoken in full, never as a symbol/abbreviation/mashed reading:
- **"degrees"**, never "°" (e.g., "one hundred and thirty degrees," never "130°" read as digits-then-symbol)
- **"angle A B C"** with the letters spaced/spoken individually, never "angle ABC" mashed into one word
- **"right angle," "acute angle," "obtuse angle," "straight angle," "reflex angle"** — always the full two-word term, never "acute" or "reflex" spoken alone
- **"vertically opposite angles"** — always the full three-word term, never shortened to "opposite angles" or "vertical angles"
- **"protractor"** — always spoken in full
- **"x degrees"** for a variable angle label, never "x" alone or "ex degrees" ambiguity
- **"angle"** for the ∠ symbol wherever it appears in question text, never skipped or read as a shape name

## 11. Assumptions & Open Questions

a. **Straight angle as a sixth classification category.** MOE's syllabus wording (1.1) names only right/acute/obtuse/reflex; this PRD adds "straight" as a taught-and-tested classification because it is pedagogically standard and is the direct visual output of 1.2's "angles on a straight line." Confirm this is desired, or whether straight angle should be narrative-only like the parallel-lines bridge.

b. **Character names/mascot are proposed defaults, not yet approved.** Priya and Rayyan (Singaporean-multicultural, per Section A's default) and Vertex the Robot (an explicit override of the default Tally the Owl mascot, justified above) require sign-off. Note that the supplied reference module used different, Western-only names (Leo, Emma, Zara, etc.) and an unnamed lion/robot combination — this PRD does **not** carry those names forward, since no `{{SPECIAL_INSTRUCTIONS}}` requesting Western-only naming was given for this build; Section A's default (Singaporean-multicultural) governs unless told otherwise.

c. **Scoped-out adjacent skill.** "Angles formed by two parallel lines and a transversal" (MOE 1.3: corresponding, alternate, interior angles) is deliberately excluded from the question bank and Simulate stations, appearing only as a one-line narrative teaser in Story Panel 6. It is a strong candidate for a future module (e.g., "ParallelQuest" or "TransversalQuest").

d. **Reference-codebase divergence — the central open item for this build.** The supplied `working-backwards-grade7-main` reference implements an earlier/simpler product generation: `useState`-only state (no reducer/action-set), 3 stations × 3 activities (not the 4-archetype Simulate heuristic), a single continuous 10-question/3-lives quiz per world (not the 4 Practice modes), no badge engine or Boss Battle modal, a folder layout of `stages/` + one `mathData.js` (not `phases/` + `config/` + `data/`), and — notably — **a browser `speechSynthesis` fallback wired into `audio.js`**, which directly contradicts Section A.4's fixed "no browser Web Speech API fallback, ever" rule. This PRD (and its paired TRD) resolves the tension by using the reference **only** for its UI/UX, visual-design-system, and layout/viewport conventions (as the requester explicitly asked), while implementing the **current, fixed** Section A product architecture for every game-mechanics and state-management decision, since Section A is declared invariant regardless of grade or topic. **This resolution should be confirmed with stakeholders before build**, since it is a real judgement call rather than a literal reading of either source document alone.

e. **World 9 vs. World 10 ordering.** Per Section A, World 9 is fixed as the mixed-review grand finale. This PRD places the real-world-application tier (Learning Objective 8) at World 10, after the grand finale, so the module's true final challenge is applied word problems rather than a decontextualised mixed review. Confirm this ordering is acceptable, or whether real-world application questions should instead be distributed across Worlds 6–10 with World 10 reserved for a second, harder mixed-review pass.

f. **Boundary-value wording in word problems** (e.g., "must be under 45°" vs. "at most 45°") needs a single house convention so generated word-problem distractors around a classification boundary are never ambiguous; flagged for the question-bank QA pass in the TRD (TRD §3.3/§4).
