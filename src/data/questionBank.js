/**
 * AngleQuest — Procedural Question Bank Generator
 * Generates unbounded, mathematically valid, clean Grade 7 questions
 * matching PRD §8 and TRD §6.3.
 */

import { WORLDS } from '../config/worlds.config.js';
import {
  classify,
  classificationLabel,
  cleanAngle,
  straightLinePartner,
  pointRemainder
} from '../utils/angleMath.js';
import { shuffle } from '../utils/shuffle.js';

let questionCounter = 1;

/**
 * Helper to guarantee exactly 4 unique options
 */
function assembleOptions(correctOption, distractorCandidates = []) {
  const optionsSet = new Set([correctOption]);
  for (const d of distractorCandidates) {
    if (d !== undefined && d !== null && d !== '') {
      const m = String(d).match(/^(-?\d+)°$/);
      if (m) {
        const val = Number(m[1]);
        if (val > 0 && val < 360) optionsSet.add(d);
      } else {
        optionsSet.add(d);
      }
    }
  }

  // If degree format e.g. "65°"
  const numMatch = String(correctOption).match(/^(\d+)°/);
  if (numMatch) {
    const base = Number(numMatch[1]);
    const offsets = [10, -10, 15, -15, 20, -20, 25, -25, 30, -30, 35, 40, 50, -50];
    for (const off of offsets) {
      if (optionsSet.size >= 4) break;
      const cand = base + off;
      if (cand > 0 && cand < 360) {
        optionsSet.add(`${cand}°`);
      }
    }
  }

  // If algebraic format e.g. "x = 25"
  const xMatch = String(correctOption).match(/^x\s*=\s*(\d+)/);
  if (xMatch) {
    const base = Number(xMatch[1]);
    const offsets = [5, -5, 10, -10, 15, -15, 20, 25];
    for (const off of offsets) {
      if (optionsSet.size >= 4) break;
      const cand = base + off;
      if (cand > 0) {
        optionsSet.add(`x = ${cand}`);
      }
    }
  }

  return shuffle(Array.from(optionsSet).slice(0, 4));
}

/**
 * Dispatcher: Generates a single question for a given worldIndex
 */
export function makeQuestion(worldIndex) {
  const world = WORLDS[worldIndex] || WORLDS[0];
  const concept = world.conceptFocus;
  const id = questionCounter++;

  switch (concept) {
    case 'classify':
      return generateClassifyQuestion(id, worldIndex);
    case 'read-protractor':
      return generateProtractorQuestion(id, worldIndex);
    case 'vertical-opposite':
      return generateVerticalOppositeQuestion(id, worldIndex);
    case 'straight-line-sum':
      return generateStraightLineQuestion(id, worldIndex);
    case 'point-sum':
      return generatePointSumQuestion(id, worldIndex);
    case 'algebraic-classify':
      return generateAlgebraicQuestion(id, worldIndex);
    case 'composite-vertical-straight':
      return generateCompositeVerticalStraightQuestion(id, worldIndex);
    case 'composite-point-straight':
      return generateCompositePointStraightQuestion(id, worldIndex);
    case 'mixed-review':
      return makeQuestion(Math.floor(Math.random() * 8)); // random from 0-7
    case 'real-world':
      return generateRealWorldQuestion(id, worldIndex);
    default:
      return generateClassifyQuestion(id, worldIndex);
  }
}

/* =========================================================================
   1. CLASSIFY QUESTION (WORLD 0: RAY RUNWAY)
   ========================================================================= */
function generateClassifyQuestion(id, worldIndex) {
  const typePool = ['acute', 'right', 'obtuse', 'straight', 'reflex'];
  const targetType = typePool[Math.floor(Math.random() * typePool.length)];

  let deg = 45;
  if (targetType === 'acute') deg = cleanAngle({ pool: 'mult5', min: 15, max: 85, avoid: [90] });
  else if (targetType === 'right') deg = 90;
  else if (targetType === 'obtuse') deg = cleanAngle({ pool: 'mult5', min: 95, max: 175, avoid: [180] });
  else if (targetType === 'straight') deg = 180;
  else if (targetType === 'reflex') deg = cleanAngle({ pool: 'mult5', min: 185, max: 345, avoid: [270, 360] });

  const correctType = classify(deg);
  const correctOption = formatTypeLabel(correctType);

  const allOptions = ['Acute angle (< 90°)', 'Right angle (= 90°)', 'Obtuse angle (90°–180°)', 'Reflex angle (> 180°)', 'Straight angle (= 180°)'];
  const distractorPool = allOptions.filter(opt => opt !== correctOption);
  const shuffledOptions = shuffle([correctOption, ...distractorPool.slice(0, 3)]);

  return {
    id,
    districtId: worldIndex,
    category: 'Classification',
    ruleTag: 'CLASSIFICATION RULE',
    visual: 'single',
    questionText: `An architectural strut forms an angle of ${deg}°. How is this angle classified?`,
    options: shuffledOptions,
    correctAnswer: correctOption,
    correctIndex: shuffledOptions.indexOf(correctOption),
    explanation: `${deg}° is classified as a ${correctType} angle because ${getTypeReason(deg, correctType)}.`,
    hint1: "Look at the angle's measure compared to 90° and 180°.",
    hint2: `0°–90° is acute, 90° is right, 90°–180° is obtuse, 180° is straight, and >180° is reflex.`,
    visualData: { deg, showClassification: false, label: `${deg}°` }
  };
}

function formatTypeLabel(type) {
  switch (type) {
    case 'acute': return 'Acute angle (< 90°)';
    case 'right': return 'Right angle (= 90°)';
    case 'obtuse': return 'Obtuse angle (90°–180°)';
    case 'straight': return 'Straight angle (= 180°)';
    case 'reflex': return 'Reflex angle (> 180°)';
    default: return 'Acute angle';
  }
}

function getTypeReason(deg, type) {
  if (type === 'acute') return 'it is strictly between 0° and 90°';
  if (type === 'right') return 'it measures exactly 90° (a quarter turn)';
  if (type === 'obtuse') return 'it is strictly between 90° and 180°';
  if (type === 'straight') return 'it measures exactly 180° (a half turn)';
  return 'it is strictly greater than 180° and less than 360°';
}

/* =========================================================================
   2. PROTRACTOR READING (WORLD 1: PROTRACTOR PLAZA)
   ========================================================================= */
function generateProtractorQuestion(id, worldIndex) {
  const deg = cleanAngle({ pool: 'mult5', min: 25, max: 155, avoid: [90] });
  const correctOption = `${deg}°`;
  const wrongScale = `${180 - deg}°`;
  const dist1 = `${deg + 10}°`;
  const dist2 = `${Math.max(10, deg - 10)}°`;

  const options = assembleOptions(correctOption, [wrongScale, dist1, dist2]);

  return {
    id,
    districtId: worldIndex,
    category: 'Protractor Reading',
    ruleTag: 'PROTRACTOR SCALE RULE',
    visual: 'protractor',
    questionText: `Read the measure of the angle on the protractor, measuring counter-clockwise from the right baseline:`,
    options,
    correctAnswer: correctOption,
    correctIndex: options.indexOf(correctOption),
    explanation: `Measuring from the right baseline starting at 0°, the ray aligns with ${deg}°. Reading ${180 - deg}° is the common error of reading the outer scale starting from the left!`,
    hint1: "Start at 0° on the right baseline and count upwards along the inner scale.",
    hint2: `Notice the angle is ${deg < 90 ? 'acute (< 90°)' : 'obtuse (> 90°)'}. Check which scale matches!`,
    visualData: { deg, hint: "Read from right baseline (0° →)" }
  };
}

/* =========================================================================
   3. VERTICALLY OPPOSITE ANGLES (WORLD 2: MIRROR JUNCTION)
   ========================================================================= */
function generateVerticalOppositeQuestion(id, worldIndex) {
  const angle = cleanAngle({ pool: 'mult5', min: 30, max: 150, avoid: [90] });
  const correctOption = `${angle}°`;
  const distStraight = `${180 - angle}°`;
  const distComplement = `${Math.abs(90 - angle)}°`;
  const distSlip = `${angle + 10}°`;

  const options = assembleOptions(correctOption, [distStraight, distComplement, distSlip]);

  return {
    id,
    districtId: worldIndex,
    category: 'Vertically Opposite Angles',
    ruleTag: 'VERTICALLY OPPOSITE RULE',
    visual: 'verticalPair',
    questionText: `Two pedestrian bridge cables intersect. If the top angle is ${angle}°, what is the unknown opposite angle x°?`,
    options,
    correctAnswer: correctOption,
    correctIndex: options.indexOf(correctOption),
    explanation: `When two straight lines cross, vertically opposite angles are always equal. Therefore, x° = ${angle}°.`,
    hint1: "Look at the two lines crossing in an 'X'. Are the angles adjacent or directly opposite?",
    hint2: "Vertically opposite angles have identical degree measures without needing arithmetic!",
    visualData: { acuteAngle: angle, target: 'bottom', topLabel: `${angle}°`, bottomLabel: 'x°' }
  };
}

/* =========================================================================
   4. STRAIGHT LINE SUM (WORLD 3: STRAIGHT BEAM BRIDGE)
   ========================================================================= */
function generateStraightLineQuestion(id, worldIndex) {
  const given = cleanAngle({ pool: 'mult5', min: 25, max: 155, avoid: [90] });
  const correct = straightLinePartner(given);
  const correctOption = `${correct}°`;

  const dist90 = `${Math.abs(90 - given)}°`;
  const dist360 = `${360 - given}°`;
  const distGiven = `${given}°`;
  const distSlip = `${correct + 10}°`;

  const options = assembleOptions(correctOption, [dist90, dist360, distGiven, distSlip]);

  return {
    id,
    districtId: worldIndex,
    category: 'Angles on a Straight Line',
    ruleTag: 'STRAIGHT LINE SUM (180°)',
    visual: 'straightLine',
    questionText: `A straight steel roof beam is divided by a support strut into two angles. One angle is ${given}°. What is x°?`,
    options,
    correctAnswer: correctOption,
    correctIndex: options.indexOf(correctOption),
    explanation: `Angles on a straight line always sum to 180°. Therefore, x = 180° − ${given}° = ${correct}°.`,
    hint1: "A straight line makes a half-turn. What is the total angle of a half-turn?",
    hint2: `Subtract ${given}° from 180°: 180 − ${given} = ${correct}°.`,
    visualData: { angle1: given, label1: `${given}°`, label2: 'x°' }
  };
}

/* =========================================================================
   5. ANGLES AT A POINT (WORLD 4: ROOFTOP RADIAL)
   ========================================================================= */
function generatePointSumQuestion(id, worldIndex) {
  const a1 = cleanAngle({ pool: 'mult5', min: 60, max: 110 });
  const a2 = cleanAngle({ pool: 'mult5', min: 60, max: 110 });
  const a3 = cleanAngle({ pool: 'mult5', min: 50, max: 100 });
  const sumKnown = a1 + a2 + a3;

  if (sumKnown >= 340 || sumKnown <= 180) {
    return generatePointSumQuestion(id, worldIndex);
  }

  const correct = 360 - sumKnown;
  const correctOption = `${correct}°`;

  const dist180Val = Math.abs(180 - (a1 + a2)) % 180;
  const dist180 = dist180Val > 0 ? `${dist180Val}°` : `${correct + 25}°`;
  const distSlip1 = `${correct + 15}°`;
  const distSlip2 = `${Math.max(15, correct - 15)}°`;

  const options = assembleOptions(correctOption, [dist180, distSlip1, distSlip2]);

  return {
    id,
    districtId: worldIndex,
    category: 'Angles at a Point',
    ruleTag: 'POINT SUM (360°)',
    visual: 'pointRadial',
    questionText: `Four cables radiate from a rooftop solar junction. Three angles measure ${a1}°, ${a2}°, and ${a3}°. What is x°?`,
    options,
    correctAnswer: correctOption,
    correctIndex: options.indexOf(correctOption),
    explanation: `Angles meeting at a point always sum to 360° (a full turn). Sum of known angles = ${a1} + ${a2} + ${a3} = ${sumKnown}°. Therefore, x = 360° − ${sumKnown}° = ${correct}°.`,
    hint1: "A full turn all the way around a central point equals 360°.",
    hint2: `Add the three known angles (${a1} + ${a2} + ${a3} = ${sumKnown}°), then subtract from 360°.`,
    visualData: { angles: [a1, a2, a3, correct], labels: [`${a1}°`, `${a2}°`, `${a3}°`, 'x°'] }
  };
}

/* =========================================================================
   6. ALGEBRAIC ANGLE PROBLEMS (WORLD 5: TYPE DETECTIVE)
   ========================================================================= */
function generateAlgebraicQuestion(id, worldIndex) {
  const isStraight = Math.random() > 0.5;

  if (isStraight) {
    const xVal = cleanAngle({ pool: 'mult5', min: 15, max: 65, avoid: [45] });
    const coeff = 2;
    const angleVal = coeff * xVal;
    const partner = 180 - angleVal;

    const correctOption = `x = ${xVal}`;
    const dist1 = `x = ${xVal + 5}`;
    const dist2 = `x = ${Math.max(5, xVal - 10)}`;
    const dist3 = `x = ${angleVal}`;

    const options = assembleOptions(correctOption, [dist1, dist2, dist3]);

    return {
      id,
      districtId: worldIndex,
      category: 'Algebraic Angle Reasoning',
      ruleTag: 'ALGEBRAIC REASONING',
      visual: 'straightLine',
      questionText: `Two angles on a straight roof beam measure ${coeff}x° and ${partner}°. Solve for x:`,
      options,
      correctAnswer: correctOption,
      correctIndex: options.indexOf(correctOption),
      explanation: `Angles on a straight line sum to 180°. So ${coeff}x + ${partner} = 180 → ${coeff}x = 180 − ${partner} = ${angleVal} → x = ${xVal}.`,
      hint1: "Set up an equation where both angle expressions sum to 180°.",
      hint2: `Subtract ${partner}° from 180°, then divide the result by ${coeff}.`,
      visualData: { angle1: partner, label1: `${partner}°`, label2: `${coeff}x°` }
    };
  } else {
    const xVal = cleanAngle({ pool: 'mult5', min: 15, max: 70, avoid: [45] });
    const angle = 2 * xVal;

    const correctOption = `x = ${xVal}`;
    const dist1 = `x = ${angle}`;
    const dist2 = `x = ${xVal + 10}`;
    const dist3 = `x = ${Math.max(5, xVal - 5)}`;

    const options = assembleOptions(correctOption, [dist1, dist2, dist3]);

    return {
      id,
      districtId: worldIndex,
      category: 'Algebraic Angle Reasoning',
      ruleTag: 'ALGEBRAIC REASONING',
      visual: 'verticalPair',
      questionText: `Two intersecting support beams form vertically opposite angles measuring 2x° and ${angle}°. What is the value of x?`,
      options,
      correctAnswer: correctOption,
      correctIndex: options.indexOf(correctOption),
      explanation: `Vertically opposite angles are equal, so 2x = ${angle}°. Dividing both sides by 2 gives x = ${xVal}.`,
      hint1: "Vertically opposite angles are equal. Set them equal to each other!",
      hint2: `Equation: 2x = ${angle}°. Divide ${angle} by 2.`,
      visualData: { acuteAngle: angle, target: 'bottom', topLabel: `${angle}°`, bottomLabel: '2x°' }
    };
  }
}

/* =========================================================================
   7. COMPOSITE VERTICAL + STRAIGHT (WORLD 6: CABLE CROSSING COMBO)
   ========================================================================= */
function generateCompositeVerticalStraightQuestion(id, worldIndex) {
  const theta = cleanAngle({ pool: 'mult5', min: 35, max: 80 });
  const supplement = 180 - theta;

  const correctOption = `${supplement}°`;
  const dist1 = `${theta}°`;
  const dist2 = `${90 - theta > 0 ? 90 - theta : theta + 15}°`;
  const dist3 = `${supplement + 10}°`;

  const options = assembleOptions(correctOption, [dist1, dist2, dist3]);

  return {
    id,
    districtId: worldIndex,
    category: 'Composite Angles',
    ruleTag: 'MULTI-STEP COMBINATION',
    visual: 'composite',
    questionText: `Two suspension cables cross with an angle of ${theta}°. A straight walkway beam meets them at the vertex. Find adjacent angle y° on the straight beam:`,
    options,
    correctAnswer: correctOption,
    correctIndex: options.indexOf(correctOption),
    explanation: `Step 1: Vertically opposite angles match at ${theta}°. Step 2: The walkway beam is a straight line, so angle y and ${theta}° sum to 180°. y = 180° − ${theta}° = ${supplement}°.`,
    hint1: "Identify the straight line and apply the 180° straight line sum rule.",
    hint2: `Calculate 180 − ${theta} = ${supplement}°.`,
    visualData: { theta, l1: `${theta}°`, l2: 'x°', l3: 'y°' }
  };
}

/* =========================================================================
   8. COMPOSITE POINT + STRAIGHT (WORLD 7: SKYLINE HUB CHALLENGE)
   ========================================================================= */
function generateCompositePointStraightQuestion(id, worldIndex) {
  const top1 = cleanAngle({ pool: 'mult5', min: 35, max: 75 });
  const top2 = 180 - top1;
  const bot1 = cleanAngle({ pool: 'mult5', min: 50, max: 90 });
  const bot2 = 180 - bot1;

  const correctOption = `${bot2}°`;
  const dist1 = `${top1}°`;
  const dist2 = `${top2}°`;
  const dist3 = `${bot1}°`;

  const options = assembleOptions(correctOption, [dist1, dist2, dist3]);

  return {
    id,
    districtId: worldIndex,
    category: 'Multi-Step Hub Challenge',
    ruleTag: 'HUB COMBO REASONING',
    visual: 'pointRadial',
    questionText: `A main diameter beam runs straight through a circular hub. The lower half is split into ${bot1}° and unknown angle z°. Find z°:`,
    options,
    correctAnswer: correctOption,
    correctIndex: options.indexOf(correctOption),
    explanation: `Since the diameter is a straight line, the angles along one side sum to 180°. Thus z = 180° − ${bot1}° = ${bot2}°.`,
    hint1: "A diameter beam splits a 360° full circle into two 180° straight line halves.",
    hint2: `Subtract ${bot1}° from 180°.`,
    visualData: {
      angles: [top1, top2, bot1, bot2],
      labels: [`${top1}°`, `${top2}°`, `${bot1}°`, 'z°']
    }
  };
}

/* =========================================================================
   9. REAL-WORLD ARCHITECTURE & APPLICATION (WORLD 9: OPENING DAY SHOWCASE)
   ========================================================================= */
function generateRealWorldQuestion(id, worldIndex) {
  const scenarios = [
    {
      text: "At 3:00 on the studio clock tower, the hour hand points at 3 and the minute hand points at 12. What type of angle do the clock hands form?",
      correct: "Right angle (= 90°)",
      distractors: ["Acute angle (< 90°)", "Obtuse angle (90°–180°)", "Straight angle (= 180°)"],
      explanation: "Each hour on a clock represents 360° ÷ 12 = 30°. From 12 to 3 is 3 hours: 3 × 30° = 90°, which is a right angle.",
      hint: "3 hours on a clock face equals one quarter of a full 360° turn.",
      visualData: { deg: 90, showClassification: false, label: "3:00" }
    },
    {
      text: "A rooftop skateboard ramp has an incline angle of 35° from the ground. How is this incline angle classified?",
      correct: "Acute angle (< 90°)",
      distractors: ["Right angle (= 90°)", "Obtuse angle (90°–180°)", "Reflex angle (> 180°)"],
      explanation: "35° is strictly between 0° and 90°, so it is an acute angle.",
      hint: "Compare 35° with the 90° boundary.",
      visualData: { deg: 35, showClassification: false, label: "35°" }
    },
    {
      text: "The peak apex of an architectural roof truss measures 120°. What type of angle is the apex?",
      correct: "Obtuse angle (90°–180°)",
      distractors: ["Acute angle (< 90°)", "Right angle (= 90°)", "Reflex angle (> 180°)"],
      explanation: "120° is strictly between 90° and 180°, so the apex forms an obtuse angle.",
      hint: "120° is wider than a 90° square corner, but less than a 180° straight line.",
      visualData: { deg: 120, showClassification: false, label: "120°" }
    },
    {
      text: "At 6:00, the clock hands point in exactly opposite directions forming a straight line. What is the angle measure between the hands?",
      correct: "180°",
      distractors: ["90°", "120°", "360°"],
      explanation: "The hands point in opposite directions along a single straight line, forming a 180° straight angle (half turn).",
      hint: "Opposite rays form a straight line.",
      visualData: { deg: 180, showClassification: false, label: "6:00" }
    },
    {
      text: "A robotic survey arm rotates 225° clockwise to inspect a foundation pillar. What classification describes this 225° rotation?",
      correct: "Reflex angle (> 180°)",
      distractors: ["Obtuse angle (90°–180°)", "Acute angle (< 90°)", "Straight angle (= 180°)"],
      explanation: "An angle greater than 180° and less than 360° is classified as a reflex angle.",
      hint: "225° has rotated past a 180° half turn!",
      visualData: { deg: 225, showClassification: false, label: "225°" }
    }
  ];

  const sc = scenarios[Math.floor(Math.random() * scenarios.length)];
  const options = shuffle([sc.correct, ...sc.distractors]);

  return {
    id,
    districtId: worldIndex,
    category: 'Real-World Architecture',
    ruleTag: 'REAL-WORLD APPLICATION',
    visual: 'single',
    questionText: sc.text,
    options,
    correctAnswer: sc.correct,
    correctIndex: options.indexOf(sc.correct),
    explanation: sc.explanation,
    hint1: sc.hint,
    hint2: "Recall the degree limits: Acute < 90°, Right = 90°, Obtuse 90°–180°, Straight = 180°, Reflex > 180°.",
    visualData: sc.visualData
  };
}

/**
 * Generate a full session of questions for PlayPhase modes
 */
export function generateSession(worldIndex, modeId = 'independent') {
  const counts = {
    guided: 5,
    independent: 10,
    timed: 8,
    boss: 5
  };
  const count = counts[modeId] || 10;
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push(makeQuestion(worldIndex));
  }
  return list;
}

export { WORLDS };
