export const WORLDS = [
  {
    id: 0,
    name: 'Ray Runway',
    emoji: '🛫',
    accent: 'var(--world-0)',
    accentColor: '#38bdf8',
    description: 'Classify a single shown angle as acute, right, obtuse, straight, or reflex.',
    conceptFocus: 'classify',
    range: 'Q1–10',
    boss: { name: 'The Crooked Compass', emoji: '🧭', reward: 'Blueprint Badge', title: 'Ruler of the Broken Needle' }
  },
  {
    id: 1,
    name: 'Protractor Plaza',
    emoji: '📐',
    accent: 'var(--world-1)',
    accentColor: '#a855f7',
    description: 'Read and estimate an angle measure from a protractor diagram (inner vs. outer scale).',
    conceptFocus: 'read-protractor',
    range: 'Q11–20',
    boss: { name: 'The Scale Swapper', emoji: '📏', reward: 'Precision Badge', title: 'Trickster of Two Scales' }
  },
  {
    id: 2,
    name: 'Mirror Junction',
    emoji: '✖️',
    accent: 'var(--world-2)',
    accentColor: '#ec4899',
    description: 'Two intersecting lines; find the unknown vertically opposite angle.',
    conceptFocus: 'vertical-opposite',
    range: 'Q21–30',
    boss: { name: 'Glitch Mirror', emoji: '🪞', reward: 'Reflection Badge', title: 'Shattered Symmetry Bot' }
  },
  {
    id: 3,
    name: 'Straight Beam Bridge',
    emoji: '🌉',
    accent: 'var(--world-3)',
    accentColor: '#3b82f6',
    description: 'Angles on a straight line (sum = 180°); solve for the missing angle.',
    conceptFocus: 'straight-line-sum',
    range: 'Q31–40',
    boss: { name: 'The Bent Beam', emoji: '🧱', reward: 'Balance Badge', title: 'Disruptor of 180° Half-Turns' }
  },
  {
    id: 4,
    name: 'Rooftop Radial',
    emoji: '☀️',
    accent: 'var(--world-4)',
    accentColor: '#f59e0b',
    description: 'Angles around a point (sum = 360°); solve for the missing angle.',
    conceptFocus: 'point-sum',
    range: 'Q41–50',
    boss: { name: 'The Loose Hub', emoji: '⚙️', reward: 'Full-Turn Badge', title: 'Wobbly 360° Rotator' }
  },
  {
    id: 5,
    name: 'Type Detective',
    emoji: '🔍',
    accent: 'var(--world-5)',
    accentColor: '#10b981',
    description: 'Angles with algebraic expressions; solve for x, then classify the angle.',
    conceptFocus: 'algebraic-classify',
    range: 'Q51–60',
    boss: { name: 'The Disguise Artist', emoji: '🎭', reward: 'Detective Badge', title: 'Master of Algebraic Riddles' }
  },
  {
    id: 6,
    name: 'Cable Crossing Combo',
    emoji: '🔀',
    accent: 'var(--world-6)',
    accentColor: '#06b6d4',
    description: 'Diagram combining vertically opposite angles and straight line sums.',
    conceptFocus: 'composite-vertical-straight',
    range: 'Q61–70',
    boss: { name: 'Tangled Cables', emoji: '⚡', reward: 'Combo Badge', title: 'High Voltage Snarl' }
  },
  {
    id: 7,
    name: 'Skyline Hub Challenge',
    emoji: '🏗️',
    accent: 'var(--world-7)',
    accentColor: '#f97316',
    description: 'Multi-step diagram combining point-sums and straight line sums.',
    conceptFocus: 'composite-point-straight',
    range: 'Q71–80',
    boss: { name: 'The Overloaded Hub', emoji: '🚨', reward: 'Engineer Badge', title: 'Core Junction Pressure Bot' }
  },
  {
    id: 8,
    name: 'Grand Tower Mix',
    emoji: '🗼',
    accent: 'var(--world-8)',
    accentColor: '#8b5cf6',
    description: 'Mixed-review grand finale combining all classification and relationship rules.',
    conceptFocus: 'mixed-review',
    range: 'Q81–90',
    boss: { name: 'The Master Inspector', emoji: '👑', reward: 'Grand Tower Badge', title: 'Chief City Code Guardian' }
  },
  {
    id: 9,
    name: 'Opening Day Showcase',
    emoji: '🏙️',
    accent: 'var(--world-9)',
    accentColor: '#f43f5e',
    description: 'Real-world architecture and engineering problems in skyline contexts.',
    conceptFocus: 'real-world',
    range: 'Q91–100',
    boss: { name: 'Ribbon-Cutting Rival', emoji: '✂️', reward: 'Chief Engineer Badge', title: 'Final Skyline Contender' }
  }
];

export const DISTRICTS = WORLDS.map(w => ({
  id: w.id,
  name: w.name,
  icon: w.emoji,
  accent: w.accent,
  accentColor: w.accentColor,
  range: w.range,
  boss: w.boss
}));
