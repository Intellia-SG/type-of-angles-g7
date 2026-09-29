/**
 * AngleQuest — Audio Engine (ElevenLabs Alice Pipeline)
 * Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
 * Model: eleven_multilingual_v2
 * 
 * Strict Specification:
 * - Checks audioMap[text] first for pre-generated static .mp3.
 * - If not in audioMap and API key exists, fetches dynamically from ElevenLabs.
 * - NO Web Speech API fallback ever. If audio is unavailable, narration silently skips.
 */
import { audioMap } from './audioMap.js';
import { VOICE_ID, MODEL_ID, STYLE_SETTINGS } from '../config/audio.config.js';

const API_KEY =
  (typeof import.meta !== 'undefined' && import.meta.env && (import.meta.env.VITE_ELEVENLABS_API_KEY || import.meta.env.ELEVENLABS_API_KEY)) || '';

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
const dynamicCache = new Map(); // "style::text" -> Promise<blobUrl | null>
const warmCache = new Map();    // url -> HTMLAudioElement
const activeAudios = new Set(); // track all currently playing audio instances

export function setMuted(val) {
  audioMuted = val;
  if (val) {
    stopNarration();
  }
}

export function isMuted() {
  return audioMuted;
}

export function stopNarration() {
  currentQueue++;
  activeAudios.forEach(audio => {
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (e) {
      // ignore
    }
  });
  activeAudios.clear();

  if (currentAudioElement) {
    try {
      currentAudioElement.pause();
      currentAudioElement.currentTime = 0;
    } catch (e) {
      // ignore
    }
    currentAudioElement = null;
  }
}

async function fetchDynamic(text, style) {
  if (!API_KEY) return null;

  const cfg = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;
  const voice_settings = {
    stability: cfg.stability,
    similarity_boost: cfg.similarity_boost,
    style: cfg.style,
    use_speaker_boost: cfg.use_speaker_boost
  };

  try {
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
          'xi-api-key': API_KEY
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings
        })
      }
    );

    if (!res.ok) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch (e) {
    return null;
  }
}

function warmStatic(url) {
  if (typeof Audio === 'undefined' || warmCache.has(url)) return;
  try {
    const a = new Audio();
    a.preload = 'auto';
    a.src = url;
    warmCache.set(url, a);
  } catch (e) {
    // ignore
  }
}

/**
 * Resolve audio URL for text
 */
export function getAudioUrl(text, style = 'statement') {
  if (!text) return Promise.resolve(null);

  if (audioMap && audioMap[text]) {
    warmStatic(audioMap[text]);
    return Promise.resolve(audioMap[text]);
  }

  const key = `${style}::${text}`;
  if (!dynamicCache.has(key)) {
    dynamicCache.set(key, fetchDynamic(text, style));
  }
  return dynamicCache.get(key);
}

function playUrl(url) {
  return new Promise(resolve => {
    if (typeof Audio === 'undefined' || !url) return resolve(false);

    // Stop any existing active audio immediately to prevent overlaps
    activeAudios.forEach(a => {
      try {
        a.pause();
        a.currentTime = 0;
      } catch (e) {}
    });
    activeAudios.clear();

    let audio;
    try {
      audio = warmCache.get(url) || new Audio(url);
      audio.currentTime = 0;
    } catch (e) {
      return resolve(false);
    }

    currentAudioElement = audio;
    activeAudios.add(audio);

    let finished = false;
    const finish = (result) => {
      if (finished) return;
      finished = true;
      activeAudios.delete(audio);
      if (currentAudioElement === audio) currentAudioElement = null;
      resolve(result);
    };

    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);

    const p = audio.play();
    if (p && p.catch) {
      p.catch(() => finish(false));
    }
  });
}

/**
 * Narrate an array of segments: [{ text, style }, ...]
 * Plays in sequence with eager preloading of next segment.
 * If audio fails or is missing, resolves immediately and moves to next segment.
 */
export async function narrate(segments, unmuted = true) {
  if (!unmuted || audioMuted || !segments || segments.length === 0) return;

  // Immediately cancel any previous narration queue and audio to prevent voice overlapping
  stopNarration();
  const myQueue = currentQueue;

  for (let i = 0; i < segments.length; i++) {
    if (myQueue !== currentQueue || audioMuted) break;

    const seg = segments[i];
    if (!seg || !seg.text) continue;

    // Eagerly preload segment i + 1
    if (i + 1 < segments.length && segments[i + 1]?.text) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style || 'statement');
    }

    const url = await getAudioUrl(seg.text, seg.style || 'statement');
    if (myQueue !== currentQueue || audioMuted) break;

    if (url) {
      await playUrl(url);
    }
    // Note: if url is null, no browser TTS is used. It silently completes immediately.
  }
}

export function speak(text, style = 'statement') {
  if (audioMuted || !text) return;
  narrate([{ text, style }], !audioMuted);
}
