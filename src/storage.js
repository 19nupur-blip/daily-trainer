// Local, on-device storage. Replaces the Claude-Artifact-only `window.storage`
// API from the original prototype so the app works standalone, offline, as a PWA.
const PREFIX = "daily-trainer:";

export async function getItem(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function setItem(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage unavailable (e.g. private mode quota) — best effort */
  }
}

export function keysWithPrefix(prefix) {
  const out = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(PREFIX + prefix)) out.push(k.slice(PREFIX.length));
  }
  return out;
}
