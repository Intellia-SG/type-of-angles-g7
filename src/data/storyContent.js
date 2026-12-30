/**
 * AngleQuest — 3 Story Sections (A, B, and C)
 * Aligned 1:1 with the 3 Simulation Stations (A, B, and C)
 */

export const STORY_PANELS = [
  {
    panel: 1,
    section: 'A',
    title: 'Section A · The Ramp & 5 Angle Families',
    text: "Priya and Rayyan, junior interns at Skyline Studio, receive the failed 58° skate ramp blueprint (safety code: 45°). Vertex projects five glowing angle families across the terrace: Acute (< 90°), Right (= 90°), Obtuse (90°–180°), Straight (= 180°), and Reflex (> 180°). Every repair starts by reading angles accurately from 0° on the protractor baseline!",
    highlight: 'Acute (< 90°), Right (= 90°), Obtuse (90°–180°), Straight (= 180°), Reflex (> 180°).',
    character: 'Vertex',
    characterEmoji: '🤖',
    image: '/assets/story/story_2.png',
    imageBg: '#1a0f4e',
    imageEmoji: '📐',
    bubble: 'Start at 0° on the baseline so you never mix up the inner and outer protractor scales!'
  },
  {
    panel: 2,
    section: 'B',
    title: 'Section B · Crossing Cables & Straight Beams',
    text: "On the pedestrian bridge and beneath the studio's horizontal steel roof beam, Priya and Rayyan uncover two golden rules. When two straight cables cross in an X, vertically opposite angles are ALWAYS equal (65° = 65°). And when a diagonal strut divides a straight 180° beam, the adjacent angles always add up to 180° (118° + 62° = 180°)!",
    highlight: 'Vertically opposite angles are ALWAYS equal; angles on a straight line add up to 180°.',
    character: 'Rayyan',
    characterEmoji: '👨🏾‍🔧',
    image: '/assets/story/story_3.png',
    imageBg: '#0d0a2e',
    imageEmoji: '✖️',
    bubble: 'On a straight 180° beam, knowing one angle gives its partner immediately: 180° minus the known angle!'
  },
  {
    panel: 3,
    section: 'C',
    title: 'Section C · Rooftop Solar Hub & Ramp Rescue',
    text: "Up on the solar rooftop, four tension cables meet at one central anchor hub. Spinning all the way around a point makes a full 360° turn — so angles around a point always sum to 360° (85° + 100° + 75° + 100° = 360°). By combining vertically opposite, straight-line, and full-turn rules, the team repairs and certifies the 45° skate ramp!",
    highlight: 'Angles around a point sum to 360° — combine all rules step by step to fix structures!',
    character: 'Priya',
    characterEmoji: '👩🏽‍💻',
    image: '/assets/story/story_5.png',
    imageBg: '#160b36',
    imageEmoji: '☀️',
    bubble: 'We balanced the 360° solar hub and fixed the ramp to 45°! Now let’s test it in the 3 Simulation Labs!'
  }
];
