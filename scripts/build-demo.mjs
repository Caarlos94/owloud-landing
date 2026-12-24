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
  // "I thought you would like to hear her story from the beginning."
  { chapter: "speckled-band-a2-ch1", seconds: 39.5, out: "demos/speckled-band-a2.json" },
  // "A boy flew into the room, followed by a small, bright light."
  { chapter: "peter-pan-a2-ch1", seconds: 35.4, out: "demos/peter-pan-a2.json" },
  // "…and then men come to look for him with guns."
  { chapter: "jungle-book-a2-ch1", seconds: 40.1, out: "demos/jungle-book-a2.json" },
  // "Yo-ho-ho, and a bottle of rum!"
  { chapter: "treasure-island-a2-ch1", seconds: 40.5, out: "demos/treasure-island-a2.json" },
  // "…Mr. Fogg was never late."
  { chapter: "around-the-world-a2-ch1", seconds: 38.4, out: "demos/around-the-world-a2.json" },
  // "The sea will only bring you trouble."
  { chapter: "robinson-crusoe-a2-ch1", seconds: 42.2, out: "demos/robinson-crusoe-a2.json" },
  // "Soon the whole street was fighting."
  { chapter: "romeo-and-juliet-a2-ch1", seconds: 39.6, out: "demos/romeo-and-juliet-a2.json" },
  // "He was in trouble almost every day."
  { chapter: "tom-sawyer-a2-ch1", seconds: 41.3, out: "demos/tom-sawyer-a2.json" },
  // "He had a walking stick and an old paper."
  { chapter: "baskervilles-a2-ch1", seconds: 36.3, out: "demos/baskervilles-a2.json" },
  // "And slowly, they made a plan."
  { chapter: "war-of-the-worlds-a2-ch1", seconds: 37.6, out: "demos/war-of-the-worlds-a2.json" },
  // "But the sisters always said no."
  { chapter: "beauty-and-the-beast-a2-ch1", seconds: 40.3, out: "demos/beauty-and-the-beast-a2.json" },
  // "…in one of the wildest parts of Europe."
  { chapter: "dracula-b1-ch1", seconds: 46.5, out: "demos/dracula-b1.json" },
  // "“That door reminds me of a very strange story,” he said."
  { chapter: "jekyll-hyde-b1-ch1", seconds: 47.8, out: "demos/jekyll-hyde-b1.json" },
  // "…so I grew up there with the Earnshaw children."
  { chapter: "wuthering-heights-b1-ch1", seconds: 42.2, out: "demos/wuthering-heights-b1.json" },
  // "Mrs. Reed never loved me, and she never pretended to."
  { chapter: "jane-eyre-b1-ch1", seconds: 47.1, out: "demos/jane-eyre-b1.json" },
  // "Now Captain Walton sat by my bed and looked at me with kind, worried eyes."
  { chapter: "frankenstein-b1-ch1", seconds: 38.2, out: "demos/frankenstein-b1.json" },
  // "When there was a problem, he always found a trick to solve it."
  { chapter: "the-odyssey-b1-ch1", seconds: 44.5, out: "demos/the-odyssey-b1.json" },
  // "It showed a young man of wonderful beauty…"
  { chapter: "dorian-gray-b1-ch1", seconds: 43, out: "demos/dorian-gray-b1.json" },
  // "“It isn't fair at all.”"
  { chapter: "little-women-b1-ch1", seconds: 43.7, out: "demos/little-women-b1.json" },
  // "For many years, the person closest to Emma had been Miss Taylor."
  { chapter: "emma-b1-ch1", seconds: 42, out: "demos/emma-b1.json" },
  // "…people stopped smiling, because something was clearly wrong."
  { chapter: "monte-cristo-b1-ch1", seconds: 45.1, out: "demos/monte-cristo-b1.json" },
  // "I saw the ghost!”"
  { chapter: "phantom-of-the-opera-b1-ch1", seconds: 44.9, out: "demos/phantom-of-the-opera-b1.json" },
  // "So sit down, and I'll tell you what really happened."
  { chapter: "don-quixote-b1-ch1", seconds: 34.7, out: "demos/don-quixote-b1.json" },
  // "His name was Jean Valjean."
  { chapter: "les-miserables-b1-ch1", seconds: 40.3, out: "demos/les-miserables-b1.json" },
  // ─── The complete classics ───
  // "…when suddenly a white rabbit with pink eyes ran close by her."
  { chapter: "alice-wonderland-ch1", seconds: 46, out: "demos/alice-wonderland.json" },
  // "…and Dorothy a little bed in another corner."
  { chapter: "wizard-of-oz-ch1", seconds: 41.8, out: "demos/wizard-of-oz.json" },
  // "The fact is, Danny Meadow Mouse was worried."
  { chapter: "danny-meadow-mouse-ch1", seconds: 53.1, out: "demos/danny-meadow-mouse.json" },
  // "…opened her bag, turned it upside down and shook it."
  { chapter: "old-mother-west-wind-ch1", seconds: 44.9, out: "demos/old-mother-west-wind.json" },
  // "My drawing number one."
  { chapter: "the-little-prince-ch1", seconds: 50.5, out: "demos/the-little-prince.json" },
  // "…with a sprig of holly between his paws, the effect was charming."
  { chapter: "velveteen-rabbit-ch1", seconds: 45.5, out: "demos/velveteen-rabbit.json" },
  // "…when thought runs gracefully free of the trammels of precision."
  { chapter: "the-time-machine-ch1", seconds: 43.9, out: "demos/the-time-machine.json" },
  // "…Marley was as dead as a door-nail."
  { chapter: "christmas-carol-ch1", seconds: 51.2, out: "demos/christmas-carol.json" },
  // "He staggered into the coach and horses, more dead than alive…"
  { chapter: "the-invisible-man-ch1", seconds: 48.2, out: "demos/the-invisible-man.json" },
  // "Two is the beginning of the end."
  { chapter: "peter-pan-ch1", seconds: 52.2, out: "demos/peter-pan.json" },
  // "Check!"
  { chapter: "the-monkeys-paw-ch1", seconds: 50.4, out: "demos/the-monkeys-paw.json" },
  // "…when Father Wolf woke up from his day's rest…"
  { chapter: "jungle-book-ch1", seconds: 46.1, out: "demos/jungle-book.json" },
  // "A country mouse invited a town mouse… to partake of his country fare."
  { chapter: "aesop-fables-ch1", seconds: 40.8, out: "demos/aesop-fables.json" },
  // "“We have not cared to live in the place ourselves,” said Lord Canterville."
  { chapter: "the-canterville-ghost-ch1", seconds: 38.7, out: "demos/the-canterville-ghost.json" },
  // "…his deeds bear the fruitage of character and destiny."
  { chapter: "from-the-heart-ch1", seconds: 40.9, out: "demos/from-the-heart.json" },
  // "She could have seen through a pair of stove lids just as well."
  { chapter: "tom-sawyer-ch1", seconds: 34.7, out: "demos/tom-sawyer.json" },
  // "…so lone and cold that the spirit of it was not even that of sadness."
  { chapter: "white-fang-ch1", seconds: 36.54, out: "demos/white-fang.json" },
  // "Because men, groping in the arctic darkness, had found a yellow metal."
  { chapter: "call-of-the-wild-ch1", seconds: 45, out: "demos/call-of-the-wild.json" },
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
