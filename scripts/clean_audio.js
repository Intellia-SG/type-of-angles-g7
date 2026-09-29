import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

async function clean() {
  if (!fs.existsSync(AUDIO_DIR)) {
    console.log('Audio directory does not exist.');
    return;
  }

  let audioMap = {};
  if (fs.existsSync(MAP_PATH)) {
    const file = fs.readFileSync(MAP_PATH, 'utf-8');
    const jsonMatch = file.match(/export const audioMap = ({[\s\S]*?});/);
    if (jsonMatch) {
      try {
        audioMap = JSON.parse(jsonMatch[1]);
      } catch (e) {
        // ignore
      }
    }
  }

  const activeFiles = new Set(
    Object.values(audioMap).map(url => path.basename(url))
  );

  const existingFiles = fs.readdirSync(AUDIO_DIR);
  let removed = 0;

  for (const file of existingFiles) {
    if (file.endsWith('.mp3') && !activeFiles.has(file)) {
      fs.unlinkSync(path.join(AUDIO_DIR, file));
      console.log(`Deleted orphaned file: ${file}`);
      removed++;
    }
  }

  console.log(`Clean complete. Removed ${removed} orphaned files.`);
}

clean();
