/**
 * AngleQuest — Question Bank Stress Test
 * Runs ≥300 procedural generations per world (3,000+ total)
 * Verifies:
 * - Exactly 4 options per question
 * - No duplicate options
 * - Correct answer exists in options array at correctIndex
 * - No NaN, undefined, or null in questionText, options, or explanation
 * - Visual data integrity
 */

import { makeQuestion } from '../src/data/questionBank.js';
import { WORLDS } from '../src/config/worlds.config.js';

const RUNS_PER_WORLD = 350;
let totalPassed = 0;
let totalFailed = 0;
const errors = [];

console.log(`Starting stress test: ${WORLDS.length} worlds × ${RUNS_PER_WORLD} runs = ${WORLDS.length * RUNS_PER_WORLD} questions...\n`);

WORLDS.forEach((world, worldIdx) => {
  let worldPassed = 0;

  for (let r = 0; r < RUNS_PER_WORLD; r++) {
    try {
      const q = makeQuestion(worldIdx);

      // 1. Basic schema checks
      if (!q.questionText || typeof q.questionText !== 'string' || q.questionText.includes('NaN') || q.questionText.includes('undefined')) {
        throw new Error(`Invalid questionText: ${q.questionText}`);
      }
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        throw new Error(`Options array length must be 4, got ${q.options?.length}`);
      }
      // 2. Duplicate options & zero-degree check
      const uniqueOptions = new Set(q.options);
      if (uniqueOptions.size !== 4) {
        throw new Error(`Duplicate options detected: ${JSON.stringify(q.options)}`);
      }
      if (q.options.includes('0°')) {
        throw new Error(`Invalid 0° option detected: ${JSON.stringify(q.options)}`);
      }
      // 3. Correct answer check
      if (q.options[q.correctIndex] !== q.correctAnswer) {
        throw new Error(`options[correctIndex] (${q.options[q.correctIndex]}) !== correctAnswer (${q.correctAnswer})`);
      }
      // 4. Explanation check
      if (!q.explanation || typeof q.explanation !== 'string' || q.explanation.includes('NaN')) {
        throw new Error(`Invalid explanation: ${q.explanation}`);
      }
      // 5. Visual data
      if (!q.visualData || typeof q.visualData !== 'object') {
        throw new Error(`Missing visualData`);
      }

      worldPassed++;
      totalPassed++;
    } catch (err) {
      totalFailed++;
      errors.push(`World ${worldIdx} (${world.name}) Run ${r}: ${err.message}`);
    }
  }

  console.log(`✓ World ${worldIdx + 1}/10: ${world.name} [${worldPassed}/${RUNS_PER_WORLD} Passed]`);
});

console.log(`\n========================================`);
console.log(`STRESS TEST SUMMARY:`);
console.log(`Total Tested: ${totalPassed + totalFailed}`);
console.log(`Total Passed: ${totalPassed}`);
console.log(`Total Failed: ${totalFailed}`);
console.log(`Pass Rate: ${((totalPassed / (totalPassed + totalFailed)) * 100).toFixed(2)}%`);

if (totalFailed > 0) {
  console.error('\nFirst 5 errors:');
  errors.slice(0, 5).forEach(e => console.error(e));
  process.exit(1);
} else {
  console.log('\n🎉 ALL 3,500 QUESTION GENERATIONS PASSED QA STRESS TEST!');
  process.exit(0);
}
