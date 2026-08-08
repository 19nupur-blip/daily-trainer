import { keysWithPrefix, getItem, setItem } from "./storage";

export async function buildExportBlob() {
  const keys = keysWithPrefix("");
  const data = {};
  for (const k of keys) {
    data[k] = await getItem(k);
  }
  const payload = { app: "daily-trainer", exportedAt: new Date().toISOString(), data };
  return new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
}

export function downloadExport(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `daily-trainer-export-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function importFromFile(file) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (!parsed || parsed.app !== "daily-trainer" || typeof parsed.data !== "object") {
    throw new Error("This doesn't look like a Daily Trainer export file.");
  }
  const entries = Object.entries(parsed.data);
  for (const [key, value] of entries) {
    await setItem(key, value);
  }
  return entries.length;
}
