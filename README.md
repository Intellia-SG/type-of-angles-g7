# AngleQuest · Grade 7 Types of Angles

> **Curriculum Alignment:** Singapore MOE Secondary 1 (Grade 7) G1 Mathematics — Geometry & Measurement (1.1 Angle Classification & 1.2 Angle Relationships)  
> **Theme:** Skyline Studio (Junior Architecture & Structural Engineering Internship)  
> **Characters:** Priya, Rayyan, and Vertex the Robot 🤖📐  

---

## 🌟 Overview

**AngleQuest** is an interactive, gamified geometry module built for Secondary 1 (Grade 7) students to master:
1. **Angle Classifications:** Acute ($0^\circ < \theta < 90^\circ$), Right ($\theta = 90^\circ$), Obtuse ($90^\circ < \theta < 180^\circ$), Straight ($\theta = 180^\circ$), and Reflex ($180^\circ < \theta < 360^\circ$).
2. **Protractor Reading:** Correctly choosing between the inner and outer scales.
3. **Vertically Opposite Angles:** Understanding that intersecting lines form identical opposite angles.
4. **Angles on a Straight Line:** Applying the half-turn sum rule ($\sum \theta = 180^\circ$).
5. **Angles at a Point:** Applying the full-turn circular sum rule ($\sum \theta = 360^\circ$).
6. **Algebraic Angle Reasoning:** Setting up and solving linear equations for unknown angles and classifying results.
7. **Composite & Multi-step Problems:** Integrating multiple rules to calculate complex cable hubs and roof trusses.

---

## 🚀 5-Phase Educational Journey

1. **Wonder & Curiosity:**  
   *Why did the rooftop skate ramp fail inspection?* Students examine the incline ($58^\circ$) versus safety code ($45^\circ$) to discover how angles govern safety and architectural design.
2. **Story (6 Panels):**  
   Priya and Rayyan explore Skyline Studio with Vertex the survey-bot, learning the five angle families, vertically opposite cable crossings, straight beam half-turns, and circular cable hub full turns.
3. **Simulate (4 Interactive Labs):**  
   - **Station 1 (Angle-O-Meter):** Concept discovery lab sweeping the ray $0^\circ \to 360^\circ$ with slider and keyboard step buttons.
   - **Station 2 (Match the Blueprint):** Build-to-target challenge matching acute, obtuse, and reflex angles within $\pm 2^\circ$.
   - **Station 3 (Wire the Rooftop Hub):** Multi-step composite solver finding unknowns $x, y, z$ around a junction hub.
   - **Station 4 (Inspect the Blueprint):** Error-detective lab identifying and fixing seeded inspection report misconceptions (protractor scale flips and arithmetic slips).
4. **Practice & Play (10 Worlds · 100 Questions):**  
   - 10 themed worlds with procedural question generation.
   - 3 lives / hearts per run with score and streak tracking.
   - 10 Boss Battles with custom names, rewards, and animations.
   - 8 Achievement Badges with automated trigger engine.
5. **Reflect & Certify:**  
   - 3-question conceptual recap quiz targeting key misconceptions.
   - Full scorecard: Total XP, Stars/30, Best Streak, 10-world star grid.
   - Open reflection prompt to Vertex explaining how to distinguish reflex and obtuse angles.
   - Confetti micro-celebration on completion!

---

## 🛠️ Tech Stack & Architecture

- **Core:** React 18, Vite 5, Tailwind CSS, PostCSS.
- **Visuals:** Inline SVG geometry engine (`AngleVisual.jsx`) with dynamic arc calculations and responsive viewBox.
- **Audio Pipeline:** ElevenLabs "Alice" voice ID `Xb7hH8MSUJpSbSDYk0k2` (`eleven_multilingual_v2`), strict ElevenLabs-only policy with silent fallback (no browser SpeechSynthesis).
- **Gamification Engine:** XP scoring (`scoring.js`), badge engine (`badgeEngine.js`), and procedural question generator (`questionBank.js`).
- **Responsive Viewport:** `100dvh` layout with `useViewport` header height synchronization (`--header-h`).

---

## 💻 Getting Started

### Development
```bash
# Install dependencies
npm install

# Start local Vite dev server
npm run dev

# Run production build
npm run build
```

### QA & Testing
```bash
# Run 3,500-question procedural stress test across all 10 worlds
node scripts/test_question_bank.js
```

### Audio Generation
```bash
# Generate offline narration audio using ElevenLabs API (requires VITE_ELEVENLABS_API_KEY in .env.local)
npm run generate-audio

# Clean orphaned audio files
npm run clean-audio
```

---

## 🎨 Art Brief for Story Panels

| Panel | Scene | Characters | Key Focus |
|---|---|---|---|
| **1** | Rooftop Skyline Studio | Priya, Rayyan, Vertex | Rejected $58^\circ$ ramp blueprint vs $45^\circ$ code |
| **2** | High-tech design studio | Vertex, Priya, Rayyan | Holographic projections of acute, right, obtuse, straight, reflex angles |
| **3** | Suspension bridge | Vertex, Priya, Rayyan | Crossing cables forming vertically opposite $65^\circ$ angles |
| **4** | Construction framing | Priya, Rayyan, Vertex | Horizontal beam split by strut into $118^\circ$ and $62^\circ$ ($180^\circ$ sum) |
| **5** | Rooftop solar hub | Vertex, Priya, Rayyan | Circular hub with 4 radiating cables totaling $360^\circ$ |
| **6** | Finished Skyline Ramp | Priya, Rayyan, Vertex | Certified ramp with approved seal and skyline celebration |
