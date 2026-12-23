// ─── Builds the home page's listening demo from the app's own content ────────
// The demo plays the opening of a real chapter with the karaoke text, and a tap
// on a word shows its translation, as in the app. This script copies what it
// needs, so the page never calls Supabase:
//
//   npm run build:demo
//
// - the chapter's first seconds, cut from its MP3 on the CDN with ffmpeg
//   (stream copy from 0 s, so it stays CBR and the transcript's times still
//   fit) → public/demo/<chapter>.mp3
// - its timed words, up to the last one that fits → src/data/demo.json
// - each word's translation in the app's languages, from the `word_entries`
//   view, the same rows the app's word sheet shows → src/data/demo.json
//
// It reads the app's public Supabase URL and key from the app's .env, like
// sync-library.mjs. Needs ffmpeg on the PATH (brew install ffmpeg).

import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The chapter and where the clip ends: the White Rabbit runs past and
// says he's late, a good place to leave someone wanting the rest
const CHAPTER = "alice-a2-ch1";
const CLIP_SECONDS = 39;

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;
if (!url || !key) {
  console.error("Missing EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_KEY");
  process.exit(1);
}

const get = async (path) => {
  const res = await fetch(`${url}/rest/v1/${path}`, { headers: { apikey: key } });
  if (!res.ok) throw new Error(`Supabase answered ${res.status}: ${await res.text()}`);
  return res.json();
};

const [chapter] = await get(
  `chapters?id=eq.${CHAPTER}&select=id,book_id,title,audio_url,transcript_url`,
);
if (!chapter) throw new Error(`No chapter "${CHAPTER}"`);

// ─── The words that fit in the clip ───
const transcript = await (await fetch(chapter.transcript_url)).json();
const words = transcript.filter((w) => w.end <= CLIP_SECONDS);

// The key the app looks a word up by: lowercase, no punctuation around it
const lookupKey = (text) =>
  text
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");

// ─── Their translations ───
const keys = [...new Set(words.map((w) => lookupKey(w.text)))];
const list = keys.map((k) => `"${k.replace(/"/g, "")}"`).join(",");
const rows = await get(
  `word_entries?select=word,translation,part_of_speech,target_lang&kind=eq.word&word=in.(${encodeURIComponent(list)})`,
);
const entries = {};
for (const row of rows) {
  entries[row.word] ??= { pos: row.part_of_speech, tr: {} };
  entries[row.word].tr[row.target_lang] = row.translation;
}

// ─── The clip ───
const work = join(tmpdir(), "owloud-demo");
await mkdir(work, { recursive: true });
const full = join(work, "full.mp3");
await writeFile(full, Buffer.from(await (await fetch(chapter.audio_url)).arrayBuffer()));
const audioFile = `/demo/${CHAPTER}.mp3`;
await mkdir(new URL("../public/demo/", import.meta.url), { recursive: true });
execFileSync("ffmpeg", [
  "-v", "error", "-y", "-i", full,
  "-t", String(CLIP_SECONDS), "-c", "copy",
  new URL(`../public${audioFile}`, import.meta.url).pathname,
]);

// Compact: a word is [text, start, end], with its lookup key when the table
// has it (names like "Alice" stay plain text, as in the app)
const demo = {
  chapter: chapter.id,
  book: chapter.book_id,
  title: chapter.title,
  audio: audioFile,
  seconds: CLIP_SECONDS,
  words: words.map((w) => {
    const k = lookupKey(w.text);
    return entries[k] ? [w.text, w.start, w.end, k] : [w.text, w.start, w.end];
  }),
  entries,
};
await writeFile(
  new URL("../src/data/demo.json", import.meta.url),
  JSON.stringify(demo) + "\n",
);

const missing = keys.filter((k) => !entries[k]);
console.log(
  `${words.length} words, ${Object.keys(entries).length} with translations` +
    (missing.length ? ` (none for: ${missing.join(", ")})` : ""),
);
