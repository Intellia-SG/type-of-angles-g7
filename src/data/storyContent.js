/**
 * AngleQuest — 6 Story Panels (PRD §7.2)
 * Dynamic 6-panel narrative sequence set in Skyline Studio
 */

export const STORY_PANELS = [
  {
    id: 1,
    title: "The Skyline Has a Secret",
    image: "/assets/story/story_1.png",
    fallbackIcon: "🏙️",
    body: "Priya and Rayyan, junior interns at Skyline Studio, are handed a failed ramp blueprint by Vertex the Robot. The city inspector rejected the rooftop skate ramp because its incline didn't meet safety code — and nobody on the team could pinpoint the exact geometric flaw!",
    quote: "Every architectural fix starts with reading angles correctly.",
    bubble: "Vertex says the ramp failed inspection due to an angle mismatch. Let's find out how angles shape our city!",
    character: "Vertex",
    characterEmoji: "🤖"
  },
  {
    id: 2,
    title: "The Angle Family Portrait",
    image: "/assets/story/story_2.png",
    fallbackIcon: "📐",
    body: "Vertex projects five glowing laser shapes around the studio. Acute angles are sharp and narrow (< 90°). Right angles form perfect square corners (= 90°). Obtuse angles spread wide (90°–180°). Straight angles make flat lines (= 180°). And reflex angles bend all the way back (> 180°)!",
    quote: "Acute (<90°), Right (=90°), Obtuse (90°–180°), Straight (=180°), Reflex (>180°).",
    bubble: "Every roof truss, door frame, and ramp in Skyline Studio belongs to one of these five angle families!",
    character: "Priya",
    characterEmoji: "👩🏽‍💻"
  },
  {
    id: 3,
    title: "Two Cables Cross",
    image: "/assets/story/story_3.png",
    fallbackIcon: "✖️",
    body: "Looking out across the pedestrian bridge, Priya points to two suspension cables crossing in an 'X' shape. Vertex explains that when two straight lines intersect, the angles directly opposite each other are vertically opposite angles — and their measures are always identical!",
    quote: "Vertically opposite angles are ALWAYS equal in measure!",
    bubble: "If the top angle is 65°, the bottom angle is guaranteed to be 65° without even touching a protractor!",
    character: "Rayyan",
    characterEmoji: "👨🏾‍🔧"
  },
  {
    id: 4,
    title: "The Straight Support Beam",
    image: "/assets/story/story_4.png",
    fallbackIcon: "🌉",
    body: "Above them, a heavy steel beam runs straight across the ceiling. A diagonal support strut joins it, dividing the 180° straight angle into two adjacent angles. Rayyan realises that no matter where the strut leans, both angles together always total exactly 180° — a half-turn!",
    quote: "Angles on a straight line always add up to 180°.",
    bubble: "If one side is 118°, the remaining angle on the straight beam must be 180° − 118° = 62°!",
    character: "Rayyan",
    characterEmoji: "👨🏾‍🔧"
  },
  {
    id: 5,
    title: "The Rooftop Cable Hub",
    image: "/assets/story/story_5.png",
    fallbackIcon: "☀️",
    body: "Up on the roof, four tension cables connect solar arrays into a single circular anchor hub. Vertex demonstrates that spinning completely around a point makes a full turn — meaning all angles meeting at a point always sum to exactly 360°!",
    quote: "Angles around a point always sum to 360° — a full turn.",
    bubble: "If three angles around the hub are 100°, 85°, and 75°, the fourth cable must take the remaining 100°!",
    character: "Vertex",
    characterEmoji: "🤖"
  },
  {
    id: 6,
    title: "Put It All Together",
    image: "/assets/story/story_6.png",
    fallbackIcon: "🏗️",
    body: "Armed with classification and the three relationship rules, Priya, Rayyan, and Vertex solve the ramp's multi-step puzzle and redraw the blueprint to perfection! Remember: when lines cross and connect, angles reveal all the secrets of structural balance.",
    quote: "Combine angle rules step by step to build sound structures!",
    bubble: "Next time three lines cross instead of two, transversal secrets will unlock. For now, let's step into the Simulation Lab!",
    character: "Vertex",
    characterEmoji: "🤖"
  }
];
