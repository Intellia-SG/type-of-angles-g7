/**
 * AngleQuest — Narration Script Helpers & Segment Generators
 * Adheres to 1:1 text parity with UI and full-word pronunciation rules.
 */

export const say = text => ({ text, style: 'statement' });
export const ask = text => ({ text, style: 'question' });
export const cheer = text => ({ text, style: 'encouragement' });
export const emphasize = text => ({ text, style: 'emphasis' });
export const think = text => ({ text, style: 'thinking' });
export const celebrate = text => ({ text, style: 'celebration' });

export function wonderNarration() {
  return [
    say("Welcome to Skyline Studio! Why did the skate ramp fail inspection?"),
    think("The ramp's angle was measured at fifty-eight degrees, but safety code requires forty-five degrees."),
    ask("What if every structure in this city is secretly made of angles, and we just need to learn how to read them?")
  ];
}

export function storyNarration(slideIdx) {
  const scripts = [
    [
      say("The Skyline Has a Secret."),
      say("Priya and Rayyan, junior interns at Skyline Studio, receive the failed ramp blueprint from Vertex the Robot."),
      emphasize("Every fix in the city starts with reading and measuring angles accurately.")
    ],
    [
      say("The Angle Family Portrait."),
      say("Vertex projects five glowing angle shapes across the studio."),
      say("An acute angle is less than ninety degrees. A right angle is exactly ninety degrees."),
      say("An obtuse angle is between ninety and one hundred and eighty degrees. A straight angle is exactly one hundred and eighty degrees."),
      say("And a reflex angle is greater than one hundred and eighty degrees!")
    ],
    [
      say("Two Cables Cross."),
      say("When two suspension cables cross on a bridge, four angles meet at one point."),
      emphasize("Angles directly opposite each other are called vertically opposite angles, and they are always equal in measure!")
    ],
    [
      say("The Straight Support Beam."),
      say("A horizontal roof beam forms a straight angle of one hundred and eighty degrees."),
      emphasize("When a diagonal support divides the beam, the angles on a straight line always add up to one hundred and eighty degrees!")
    ],
    [
      say("The Rooftop Cable Hub."),
      say("Four solar-panel cables radiate outward from one central hub."),
      emphasize("A complete full turn all the way around a point always adds up to three hundred and sixty degrees!")
    ],
    [
      say("Put It All Together."),
      say("By combining vertically opposite angles and straight line rules, Priya and Rayyan calculate the exact angle needed to fix the ramp!"),
      celebrate("Great work! Step into the simulation lab to calibrate your laser protractors!")
    ]
  ];

  return scripts[slideIdx] || [say("Let's continue our Skyline journey!")];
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
        say("Station Two: Match the Blueprint."),
        say("Rotate the moving ray until it matches the target blueprint angle within plus or minus two degrees.")
      ];
    case 2:
      return [
        say("Station Three: Wire the Rooftop Hub."),
        say("Use vertically opposite angles, straight lines, and point-sums to solve for all three missing angles.")
      ];
    case 3:
      return [
        say("Station Four: Inspect the Blueprint."),
        say("Find the seeded mistake in the junior engineer's inspection report and choose the correct fix.")
      ];
    default:
      return [say("Explore this simulation station.")];
  }
}

export function playQuestionNarration(text) {
  return [ask(text)];
}

export function playCorrectNarration(count) {
  const cheers = [
    cheer("Brilliant work! That angle is spot on!"),
    cheer("Correct! Your architectural calculations are sharp!"),
    cheer("Exact angle calculated! Excellent precision!"),
    celebrate("Fantastic! Another blueprint approved by Vertex!"),
    cheer("Spot on! The structural beams are perfectly aligned!")
  ];
  return [cheers[count % cheers.length]];
}

export function playWrongNarration(qIndex) {
  const hints = [
    think("Not quite. Remember to check if it's on a straight line or around a point!"),
    think("Double check your calculation. Vertically opposite angles are always equal!"),
    think("Let's review the rule. Angles on a straight line add up to one hundred and eighty degrees.")
  ];
  return [hints[qIndex % hints.length]];
}

export function playHint1Narration(hintText) {
  return [say(hintText || "Here is a hint: check the geometric rule that applies.")];
}

export function playHint2Narration(hintText) {
  return [say(hintText || "Here is the arithmetic step to find the missing angle.")];
}

export function districtCompleteNarration(stars) {
  if (stars === 3) {
    return [celebrate("Outstanding work! Three stars earned! You are a master skyline builder!")];
  } else if (stars === 2) {
    return [cheer("Great job! Two stars earned! You passed the city inspection!")];
  } else if (stars === 1) {
    return [say("Good effort! One star earned. Keep practicing to master all angles!")];
  }
  return [say("World complete. Try again to boost your stars and XP!")];
}

export function bossStartNarration(bossName) {
  return [
    emphasize(`Warning! The ${bossName} has arrived to challenge your angle expertise!`),
    say("Five high-stakes questions. You have three lives. Stay focused!")
  ];
}

export function bossWinNarration(bossName) {
  return [
    celebrate(`Victory! You defeated the ${bossName}! The skyline is safe and your new badge is unlocked!`)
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
