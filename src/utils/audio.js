/**
 * AngleQuest — Alice-Only Audio Engine (ElevenLabs)
 * Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
 * Model: eleven_multilingual_v2
 *
 * Strict Specification:
 * - Uses ONLY Alice voice narration across all phases and modules.
 * - Checks audioMap[text] first for pre-generated static Alice .mp3 files.
 * - Optional dynamic fallback only when VITE_ELEVENLABS_API_KEY is configured.
 * - NO Web Speech API and NO synthetic Web Audio tones.
 */
import { audioMap } from './audioMap.js';
import { VOICE_ID, MODEL_ID, STYLE_SETTINGS } from '../config/audio.config.js';

const API_KEY =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    (import.meta.env.VITE_ELEVENLABS_API_KEY || import.meta.env.ELEVENLABS_API_KEY)) ||
  '';

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
const dynamicCache = new Map();
const warmCache = new Map();
const activeAudios = new Set();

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
  activeAudios.forEach((audio) => {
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
          voice_settings: {
            stability: cfg.stability,
            similarity_boost: cfg.similarity_boost,
            style: cfg.style,
            use_speaker_boost: cfg.use_speaker_boost
          }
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
  return new Promise((resolve) => {
    if (typeof Audio === 'undefined' || !url) return resolve(false);

    activeAudios.forEach((a) => {
      try {
        a.pause();
        a.currentTime = 0;
      } catch (e) {
        // ignore
      }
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
 * Narrate an array of Alice segments: [{ text, style }, ...] or a single string.
 * Plays sequentially with eager preloading and zero overlapping voices.
 */
export async function narrate(input, unmuted = true) {
  if (!unmuted || audioMuted || !input) return;

  const segments = Array.isArray(input)
    ? input
    : typeof input === 'string'
    ? [{ text: input, style: 'statement' }]
    : [input];

  if (segments.length === 0) return;

  stopNarration();
  const myQueue = currentQueue;

  for (let i = 0; i < segments.length; i++) {
    if (myQueue !== currentQueue || audioMuted) break;

    const raw = segments[i];
    const seg = typeof raw === 'string' ? { text: raw, style: 'statement' } : raw;
    if (!seg || !seg.text) continue;

    if (i + 1 < segments.length) {
      const next = segments[i + 1];
      const nextText = typeof next === 'string' ? next : next?.text;
      const nextStyle = typeof next === 'string' ? 'statement' : next?.style || 'statement';
      if (nextText) getAudioUrl(nextText, nextStyle);
    }

    const url = await getAudioUrl(seg.text, seg.style || 'statement');
    if (myQueue !== currentQueue || audioMuted) break;

    if (url) {
      await playUrl(url);
    }
  }
}

export function speak(text, style = 'statement') {
  if (audioMuted || !text) return;
  narrate([{ text, style }], !audioMuted);
}
