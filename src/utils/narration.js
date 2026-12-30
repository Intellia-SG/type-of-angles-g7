/**
 * AngleQuest — Alice Narration Scripts
 * Every segment maps 1:1 to a pre-generated Alice voice .mp3 in audioMap.js
 * so narration plays cleanly in every phase (Intro/Wonder/Story/Simulate/Play/Boss/Reflect/Celebration).
 */

export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });

export function wonderNarration() {
  return [
    say("Welcome to Skyline Studio! Why did the skate ramp fail inspection?"),
    think("The ramp's angle was measured at fifty-eight degrees, but safety code requires forty-five degrees."),
    ask("What if every structure in this city is secretly made of angles, and we just need to learn how to read them?")
  ];
}

export function storyNarration(slideIdx) {
  const scripts = [
    // Section A: Ramp Mystery, 5 Angle Families & Protractor
    [
      say("The Angle Family Portrait."),
      say("Priya and Rayyan, junior interns at Skyline Studio, receive the failed ramp blueprint from Vertex the Robot."),
      say("An acute angle is less than ninety degrees. A right angle is exactly ninety degrees."),
      say("An obtuse angle is between ninety and one hundred and eighty degrees. A straight angle is exactly one hundred and eighty degrees."),
      say("And a reflex angle is greater than one hundred and eighty degrees!")
    ],
    // Section B: Crossing Cables (Vertically Opposite) & Straight Support Beam (180°)
    [
      say("Two Cables Cross."),
      say("When two suspension cables cross on a bridge, four angles meet at one point."),
      emphasize("Angles directly opposite each other are called vertically opposite angles, and they are always equal in measure!"),
      say("The Straight Support Beam."),
      emphasize("When a diagonal support divides the beam, the angles on a straight line always add up to one hundred and eighty degrees!")
    ],
    // Section C: Rooftop Cable Hub (360°) & Combining Rules
    [
      say("The Rooftop Cable Hub."),
      say("Four solar-panel cables radiate outward from one central hub."),
      emphasize("A complete full turn all the way around a point always adds up to three hundred and sixty degrees!"),
      say("By combining vertically opposite angles and straight line rules, Priya and Rayyan calculate the exact angle needed to fix the ramp!"),
      celebrate("Great work! Step into the simulation lab to calibrate your laser protractors!")
    ]
  ];

  return scripts[slideIdx] || scripts[0];
}

export function simStationIntro(stationIdx) {
  switch (stationIdx) {
    case 0:
      return [
        say("Station One: The Angle-O-Meter."),
        say("Drag the slider or use the degree buttons to sweep the ray through all five angle classification ranges.")
      ];
    case 1:
      return [
        say("Station Four: Inspect the Blueprint."),
        say("Find the seeded mistake in the junior engineer's inspection report and choose the correct fix.")
      ];
    case 2:
      return [
        say("Station Three: Wire the Rooftop Hub."),
        say("Use vertically opposite angles, straight lines, and point-sums to solve for all three missing angles.")
      ];
    default:
      return [say("Every fix in the city starts with reading and measuring angles accurately.")];
  }
}

export function simSuccessNarration(stationIdx) {
  if (stationIdx === 0) return [cheer("Brilliant work! That angle is spot on!")];
  if (stationIdx === 1) return [cheer("Spot on! The structural beams are perfectly aligned!")];
  return [celebrate("Fantastic! Another blueprint approved by Vertex!")];
}

export function simFeedbackNarration(type) {
  switch (type) {
    case 'spot-correct':
      return [cheer("Exact angle calculated! Excellent precision!")];
    case 'spot-wrong':
      return [think("Not quite. Remember to check if it's on a straight line or around a point!")];
    case 'opposite-rule':
      return [think("Double check your calculation. Vertically opposite angles are always equal!")];
    case 'straight-rule':
      return [think("Let's review the rule. Angles on a straight line add up to one hundred and eighty degrees.")];
    default:
      return [cheer("Correct! Your architectural calculations are sharp!")];
  }
}

export function playMapIntroNarration() {
  return [
    say("Every fix in the city starts with reading and measuring angles accurately.")
  ];
}

export function playQuestionIntroNarration(category = '') {
  const c = category.toLowerCase();
  if (c.includes('protractor')) {
    return [say("Rotate the moving ray until it matches the target blueprint angle within plus or minus two degrees.")];
  }
  if (c.includes('vertical')) {
    return [say("Angles directly opposite each other are called vertically opposite angles, and they are always equal in measure!")];
  }
  if (c.includes('straight')) {
    return [say("When a diagonal support divides the beam, the angles on a straight line always add up to one hundred and eighty degrees!")];
  }
  if (c.includes('point') || c.includes('hub')) {
    return [say("A complete full turn all the way around a point always adds up to three hundred and sixty degrees!")];
  }
  return [say("Every fix in the city starts with reading and measuring angles accurately.")];
}

export function playCorrectNarration(count = 1) {
  const cheers = [
    cheer("Brilliant work! That angle is spot on!"),
    cheer("Correct! Your architectural calculations are sharp!"),
    cheer("Exact angle calculated! Excellent precision!"),
    celebrate("Fantastic! Another blueprint approved by Vertex!"),
    cheer("Spot on! The structural beams are perfectly aligned!")
  ];
  return [cheers[count % cheers.length]];
}

export function playWrongNarration(qIndex = 0) {
  const hints = [
    think("Not quite. Remember to check if it's on a straight line or around a point!"),
    think("Double check your calculation. Vertically opposite angles are always equal!"),
    think("Let's review the rule. Angles on a straight line add up to one hundred and eighty degrees.")
  ];
  return [hints[qIndex % hints.length]];
}

export function playHint1Narration(category = '') {
  const c = category.toLowerCase();
  if (c.includes('vertical')) {
    return [think("Double check your calculation. Vertically opposite angles are always equal!")];
  }
  return [think("Not quite. Remember to check if it's on a straight line or around a point!")];
}

export function playHint2Narration() {
  return [think("Let's review the rule. Angles on a straight line add up to one hundred and eighty degrees.")];
}

export function districtCompleteNarration(stars) {
  if (stars >= 2) {
    return [celebrate("Fantastic! Another blueprint approved by Vertex!")];
  }
  return [cheer("Correct! Your architectural calculations are sharp!")];
}

export function bossStartNarration() {
  return [
    emphasize("By combining vertically opposite angles and straight line rules, Priya and Rayyan calculate the exact angle needed to fix the ramp!")
  ];
}

export function bossWinNarration() {
  return [
    celebrate("Fantastic! Another blueprint approved by Vertex!")
  ];
}

export function reflectNarration() {
  return [
    say("Welcome to the Reflection phase. Let's review the key angle concepts you learned at Skyline Studio.")
  ];
}

export function reflectCompleteNarration() {
  return [
    celebrate("Outstanding reflection! You have completed the AngleQuest curriculum! Congratulations, Chief Skyline Engineer!")
  ];
}
