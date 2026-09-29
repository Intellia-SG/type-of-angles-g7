import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const MODEL_ID = 'eleven_multilingual_v2';
let API_KEY = process.env.VITE_ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY || '';

if (!API_KEY) {
  for (const envFile of ['.env.local', '.env']) {
    const envPath = path.join(__dirname, '..', envFile);
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf-8');
      const match = content.match(/(?:VITE_)?ELEVENLABS_API_KEY\s*=\s*([^\r\n]+)/);
      if (match) {
        API_KEY = match[1].trim().replace(/^["']|["']$/g, '');
        break;
      }
    }
  }
}

const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

export const phrases = [
  // Wonder
  { text: "Welcome to Skyline Studio! Why did the skate ramp fail inspection?", style: 'statement' },
  { text: "The ramp's angle was measured at fifty-eight degrees, but safety code requires forty-five degrees.", style: 'thinking' },
  { text: "What if every structure in this city is secretly made of angles, and we just need to learn how to read them?", style: 'question' },

  // Story 1
  { text: "The Skyline Has a Secret.", style: 'statement' },
  { text: "Priya and Rayyan, junior interns at Skyline Studio, receive the failed ramp blueprint from Vertex the Robot.", style: 'statement' },
  { text: "Every fix in the city starts with reading and measuring angles accurately.", style: 'emphasis' },

  // Story 2
  { text: "The Angle Family Portrait.", style: 'statement' },
  { text: "Vertex projects five glowing angle shapes across the studio.", style: 'statement' },
  { text: "An acute angle is less than ninety degrees. A right angle is exactly ninety degrees.", style: 'statement' },
  { text: "An obtuse angle is between ninety and one hundred and eighty degrees. A straight angle is exactly one hundred and eighty degrees.", style: 'statement' },
  { text: "And a reflex angle is greater than one hundred and eighty degrees!", style: 'statement' },

  // Story 3
  { text: "Two Cables Cross.", style: 'statement' },
  { text: "When two suspension cables cross on a bridge, four angles meet at one point.", style: 'statement' },
  { text: "Angles directly opposite each other are called vertically opposite angles, and they are always equal in measure!", style: 'emphasis' },

  // Story 4
  { text: "The Straight Support Beam.", style: 'statement' },
  { text: "A horizontal roof beam forms a straight angle of one hundred and eighty degrees.", style: 'statement' },
  { text: "When a diagonal support divides the beam, the angles on a straight line always add up to one hundred and eighty degrees!", style: 'emphasis' },

  // Story 5
  { text: "The Rooftop Cable Hub.", style: 'statement' },
  { text: "Four solar-panel cables radiate outward from one central hub.", style: 'statement' },
  { text: "A complete full turn all the way around a point always adds up to three hundred and sixty degrees!", style: 'emphasis' },

  // Story 6
  { text: "Put It All Together.", style: 'statement' },
  { text: "By combining vertically opposite angles and straight line rules, Priya and Rayyan calculate the exact angle needed to fix the ramp!", style: 'statement' },
  { text: "Great work! Step into the simulation lab to calibrate your laser protractors!", style: 'celebration' },

  // Simulation Intros
  { text: "Station One: The Angle-O-Meter.", style: 'statement' },
  { text: "Drag the slider or use the degree buttons to sweep the ray through all five angle classification ranges.", style: 'statement' },
  { text: "Station Two: Match the Blueprint.", style: 'statement' },
  { text: "Rotate the moving ray until it matches the target blueprint angle within plus or minus two degrees.", style: 'statement' },
  { text: "Station Three: Wire the Rooftop Hub.", style: 'statement' },
  { text: "Use vertically opposite angles, straight lines, and point-sums to solve for all three missing angles.", style: 'statement' },
  { text: "Station Four: Inspect the Blueprint.", style: 'statement' },
  { text: "Find the seeded mistake in the junior engineer's inspection report and choose the correct fix.", style: 'statement' },

  // Feedback & Celebrations
  { text: "Brilliant work! That angle is spot on!", style: 'encouragement' },
  { text: "Correct! Your architectural calculations are sharp!", style: 'encouragement' },
  { text: "Exact angle calculated! Excellent precision!", style: 'encouragement' },
  { text: "Fantastic! Another blueprint approved by Vertex!", style: 'celebration' },
  { text: "Spot on! The structural beams are perfectly aligned!", style: 'encouragement' },
  { text: "Not quite. Remember to check if it's on a straight line or around a point!", style: 'thinking' },
  { text: "Double check your calculation. Vertically opposite angles are always equal!", style: 'thinking' },
  { text: "Let's review the rule. Angles on a straight line add up to one hundred and eighty degrees.", style: 'thinking' },

  // Reflect
  { text: "Welcome to the Reflection phase. Let's review the key angle concepts you learned at Skyline Studio.", style: 'statement' },
  { text: "Outstanding reflection! You have completed the AngleQuest curriculum! Congratulations, Chief Skyline Engineer!", style: 'celebration' }
];

async function generate() {
  if (!API_KEY) {
    console.log('No VITE_ELEVENLABS_API_KEY found. Skipping offline TTS generation.');
    return;
  }

  const map = {};
  console.log(`Generating audio for ${phrases.length} phrases...`);

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const safeName = text.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 40);
    const filename = `audio_${safeName}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    const relUrl = `/assets/audio/${filename}`;

    map[text] = relUrl;

    if (fs.existsSync(filePath)) {
      console.log(`[SKIP] Already exists: ${filename}`);
      continue;
    }

    try {
      console.log(`[FETCH] Generating: ${text.slice(0, 30)}...`);
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
          'xi-api-key': API_KEY
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID
        })
      });

      if (!res.ok) {
        console.error(`Error generating "${text}": ${res.statusText}`);
        continue;
      }

      const buffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(filePath, buffer);
      console.log(`[SAVED] ${filename}`);
    } catch (err) {
      console.error(`Failed to generate "${text}":`, err.message);
    }
  }

  const mapContent = `/**
 * AngleQuest — Pre-generated Audio Map
 * Auto-generated by scripts/generate_audio.js
 */
export const audioMap = ${JSON.stringify(map, null, 2)};
`;
  fs.writeFileSync(MAP_PATH, mapContent, 'utf-8');
  console.log('Audio generation completed and audioMap.js updated.');
}

generate();
