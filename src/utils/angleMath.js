/**
 * AngleQuest — Domain Math Utilities
 * Single source of truth for angle classification, clean angle generation,
 * and relationship rules (vertically opposite, angles on a straight line, angles at a point).
 */

/**
 * Classify an angle measure in degrees (0° to 360°)
 * @param {number} deg 
 * @returns {'acute' | 'right' | 'obtuse' | 'straight' | 'reflex'}
 */
export function classify(deg) {
  const d = Math.round(deg * 10) / 10;
  if (d > 0 && d < 90) return 'acute';
  if (d === 90) return 'right';
  if (d > 90 && d < 180) return 'obtuse';
  if (d === 180) return 'straight';
  if (d > 180 && d < 360) return 'reflex';
  return 'acute'; // fallback safe
}

/**
 * Label with proper capitalization and styling
 * @param {string} type 
 * @returns {string} e.g. "Acute Angle"
 */
export function classificationLabel(type) {
  switch (type) {
    case 'acute': return 'Acute Angle (< 90°)';
    case 'right': return 'Right Angle (90°)';
    case 'obtuse': return 'Obtuse Angle (90° – 180°)';
    case 'straight': return 'Straight Angle (180°)';
    case 'reflex': return 'Reflex Angle (180° – 360°)';
    default: return 'Angle';
  }
}

/**
 * Clean angle picker ensuring valid educational numbers
 * Multiple of 5° for early worlds, integer for later worlds.
 * Resamples on collision with `avoid` boundaries.
 */
export function cleanAngle({
  pool = 'mult5',
  min = 15,
  max = 345,
  avoid = [90, 180, 270, 360]
} = {}) {
  const avoidSet = new Set(avoid.map(Math.round));
  const step = pool === 'mult5' ? 5 : 1;
  const candidates = [];

  for (let val = Math.ceil(min / step) * step; val <= max; val += step) {
    if (!avoidSet.has(val)) {
      candidates.push(val);
    }
  }

  if (candidates.length === 0) return 45; // safe fallback
  return candidates[Math.floor(Math.random() * candidates.length)];
}

/**
 * Vertically opposite angle rule
 * If two straight lines intersect, vertically opposite angles are equal.
 */
export function verticalOpposite(deg) {
  return deg;
}

/**
 * Angles on a straight line rule (sum = 180°)
 * @param {number} deg 
 * @returns {number} 180 - deg
 */
export function straightLinePartner(deg) {
  if (deg <= 0 || deg >= 180) {
    throw new Error(`Angle ${deg} is outside (0, 180) for a straight line pair`);
  }
  return 180 - deg;
}

/**
 * Angles at a point rule (sum = 360°)
 * @param {number[]} knownDegs 
 * @returns {number}
 */
export function pointRemainder(knownDegs) {
  const sum = knownDegs.reduce((a, b) => a + b, 0);
  const rem = 360 - sum;
  if (rem <= 0 || rem >= 360) {
    throw new Error(`Known angles sum to ${sum}°, invalid for angles at a point`);
  }
  return rem;
}

/**
 * Solve linear angle equation: coeff * x + constant = targetSum
 * e.g., 2x + 20 = 180 => x = 80
 * Returns { x, angleVal } where x is positive integer.
 */
export function solveLinearAngle({ coeff, constant = 0, targetSum }) {
  const numerator = targetSum - constant;
  if (coeff <= 0 || numerator <= 0 || numerator % coeff !== 0) {
    return null;
  }
  const x = numerator / coeff;
  return { x, angleVal: targetSum };
}

/**
 * Generate 3 sensible distractors for multiple choice options
 * avoiding duplicates and the correct answer.
 */
export function makeDistractors(correctVal, ruleContext = {}) {
  const { type, given, target = 180 } = ruleContext;
  const distractors = new Set();
  const c = Math.round(correctVal);

  if (type === 'straight-line') {
    // Common student mistakes:
    // 1. 90 - given (complement confusion)
    if (given && 90 - given > 0 && 90 - given !== c) distractors.add(90 - given);
    // 2. 360 - given (point-sum confusion)
    if (given && 360 - given !== c) distractors.add(360 - given);
    // 3. given itself (forgot to subtract)
    if (given && given !== c) distractors.add(given);
    // 4. Arithmetic slip (+/- 10)
    distractors.add(c + 10);
    if (c - 10 > 0) distractors.add(c - 10);
  } else if (type === 'point-sum') {
    // 1. 180 - given (straight line confusion)
    if (given && 180 - given > 0 && 180 - given !== c) distractors.add(180 - given);
    // 2. 90 - given
    if (given && 90 - given > 0 && 90 - given !== c) distractors.add(90 - given);
    // 3. Arithmetic slips
    distractors.add(c + 15);
    if (c - 15 > 0) distractors.add(c - 15);
    distractors.add(c + 20);
  } else if (type === 'protractor') {
    // 1. Wrong scale read (180 - correct)
    if (180 - c !== c && 180 - c > 0) distractors.add(180 - c);
    distractors.add(c + 10);
    if (c - 10 > 0) distractors.add(c - 10);
    distractors.add(c + 20);
  } else if (type === 'classify') {
    // Not numeric, handled separately
  }

  // Generic fallback if not enough distractors
  const offsets = [5, -5, 10, -10, 15, -15, 20, -20, 25];
  for (const off of offsets) {
    if (distractors.size >= 3) break;
    const cand = c + off;
    if (cand > 0 && cand < 360 && cand !== c) {
      distractors.add(cand);
    }
  }

  return Array.from(distractors).slice(0, 3);
}

/**
 * Convert polar to cartesian coordinates for SVG rendering
 * @param {number} cx Center X
 * @param {number} cy Center Y
 * @param {number} radius Radius
 * @param {number} angleInDegrees Angle from positive X axis clockwise (or counter-clockwise)
 */
export function polarToCartesian(cx, cy, radius, angleInDegrees) {
  const radians = (angleInDegrees * Math.PI) / 180.0;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy - radius * Math.sin(radians) // SVG Y is inverted
  };
}

/**
 * Generate an SVG arc path string from startAngle to endAngle (in degrees)
 * Angles are measured counter-clockwise from positive X-axis (east = 0°, north = 90°)
 */
export function describeArc(cx, cy, radius, startAngle, endAngle) {
  let diff = endAngle - startAngle;
  if (diff < 0) diff += 360;
  if (diff >= 360) diff = 359.99; // avoid degenerate full circle in arc command

  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  const largeArcFlag = diff > 180 ? 1 : 0;
  const sweepFlag = 0; // counter-clockwise in SVG coordinates

  return [
    'M', start.x, start.y,
    'A', radius, radius, 0, largeArcFlag, sweepFlag, end.x, end.y
  ].join(' ');
}
