// ─── Builds the listening demos from the app's own content ──────────────────
// A demo plays the opening of a real chapter with the karaoke text, and a tap
// on a word shows its translation, as in the app: the home's, and one on each
// book page. This script copies what each needs, so no page calls Supabase:
//
//   npm run build:demo                          every clip in CLIPS
//   npm run build:demo -- great-gatsby-b1-ch1   just that one
//
// - the chapter's first seconds, cut from its MP3 on the CDN with ffmpeg
//   (stream copy from 0 s, so it stays CBR and the transcript's times still
//   fit) → public/demo/<chapter>.mp3
// - its timed words, up to the last one that fits → the clip's data file
// - each word's translation in the demo's languages, from the `word_entries`
//   view, the same rows the app's word sheet shows → the clip's data file
//
// It reads the app's public Supabase URL and key from the app's .env, like
// sync-library.mjs. Needs ffmpeg on the PATH (brew install ffmpeg).

import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Each clip: its chapter, where it ends (just after a sentence that leaves you
// wanting the rest) and the data file it writes, in src/data/
const CLIPS = [
  // The home's: the White Rabbit runs past and says he's late
  { chapter: "alice-a2-ch1", seconds: 39, out: "demo.json" },
  // The book pages' (src/data/bookPages.ts)
  // "He just kept Marley's money."
  { chapter: "christmas-carol-a2-ch1", seconds: 39.9, out: "demos/christmas-carol-a2.json" },
  // "His name was Jay Gatsby."
  { chapter: "great-gatsby-b1-ch1", seconds: 34.2, out: "demos/great-gatsby-b1.json" },
  // "She was also the kindest person I have ever known."
  { chapter: "pride-and-prejudice-b1-ch1", seconds: 40.6, out: "demos/pride-and-prejudice-b1.json" },
];
// The languages the demo translates into (ListenDemo.astro's menu): the
// app's released ones, so a language still being built stays out
const LANGUAGES = ["es", "pt", "fr", "it", "ja", "ko", "zh-Hant"];

const only = process.argv[2];
const clips = only ? CLIPS.filter((c) => c.chapter === only) : CLIPS;
if (!clips.length) {
  console.error(`"${only}" isn't in CLIPS`);
  process.exit(1);
}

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

async function buildClip({ chapter: id, seconds, out }) {
  const [chapter] = await get(
    `chapters?id=eq.${id}&select=id,book_id,title,audio_url,transcript_url`,
  );
  if (!chapter) throw new Error(`No chapter "${id}"`);

  // ─── The words that fit in the clip ───
  const transcript = await (await fetch(chapter.transcript_url)).json();
  const words = transcript.filter((w) => w.end <= seconds);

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
    `word_entries?select=word,translation,part_of_speech,target_lang&kind=eq.word` +
      `&target_lang=in.(${LANGUAGES.join(",")})&word=in.(${encodeURIComponent(list)})`,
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
  const audioFile = `/demo/${id}.mp3`;
  await mkdir(new URL("../public/demo/", import.meta.url), { recursive: true });
  execFileSync("ffmpeg", [
    "-v", "error", "-y", "-i", full,
    "-t", String(seconds), "-c", "copy",
    new URL(`../public${audioFile}`, import.meta.url).pathname,
  ]);

  // Compact: a word is [text, start, end], with its lookup key when the table
  // has it (names like "Alice" stay plain text, as in the app)
  const demo = {
    chapter: chapter.id,
    book: chapter.book_id,
    title: chapter.title,
    audio: audioFile,
    seconds,
    words: words.map((w) => {
      const k = lookupKey(w.text);
      return entries[k] ? [w.text, w.start, w.end, k] : [w.text, w.start, w.end];
    }),
    entries,
  };
  const outFile = new URL(`../src/data/${out}`, import.meta.url);
  await mkdir(new URL(".", outFile), { recursive: true });
  await writeFile(outFile, JSON.stringify(demo) + "\n");

  const missing = keys.filter((k) => !entries[k]);
  console.log(
    `${id}: ${words.length} words, ${Object.keys(entries).length} with translations` +
      (missing.length ? ` (none for: ${missing.join(", ")})` : ""),
  );
}

for (const clip of clips) await buildClip(clip);
