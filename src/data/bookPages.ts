// ─── Book pages: one page per book, at /biblioteca/<slug>/ and /en/library/<slug>/
// A pilot (2026-12-24): three books get their own page, so a search for one of
// them (or an AI asked about it) finds Owloud. Each page plays the opening of
// chapter 1 with its karaoke text, lists the chapters and answers the usual
// questions. What a page adds to its library.json entry lives here: chapter
// titles and lengths from the `chapters` table, the clip from
// scripts/build-demo.mjs (src/data/demos/, public/demo/). The pages' copy is
// in i18n/book.ts.

import { libraryItem, type LibraryItem } from "./library";
import christmasCarolDemo from "./demos/christmas-carol-a2.json";
import greatGatsbyDemo from "./demos/great-gatsby-b1.json";
import prideAndPrejudiceDemo from "./demos/pride-and-prejudice-b1.json";
import { libraryPath, type Lang } from "../i18n/ui";

// A listening demo's data, as scripts/build-demo.mjs writes it. The JSON's own
// type names each clip's words as keys, so entries is widened to any word.
export type Demo = Omit<typeof christmasCarolDemo, "entries"> & {
  entries: Record<string, { pos: string; tr: Record<string, string> }>;
};

export interface BookPage {
  item: LibraryItem;
  slug: string; // the page's address, /biblioteca/<slug>/
  nameEs: string; // the title it's known by in Spanish
  published: number; // the original's year
  work: Record<Lang, string>; // what the original is: "la novela", "novel"
  hasFullBook: boolean; // the complete original is in the library too (B2)
  chapters: { title: string; seconds: number }[];
  demo: Demo;
  demoEnd: Record<Lang, string>; // the question when the clip ends
  related: string[]; // library ids, same level
}

export const bookPages: BookPage[] = [
  {
    item: libraryItem("christmas-carol-a2"),
    slug: "a-christmas-carol-a2",
    nameEs: "Cuento de Navidad",
    published: 1843,
    work: { es: "la novela corta", en: "novella" },
    hasFullBook: true,
    chapters: [
      { title: "The Coldest Man in London", seconds: 327 },
      { title: "Christmas Long Ago", seconds: 316 },
      { title: "God Bless Us, Every One", seconds: 330 },
      { title: "The Ghost in Black", seconds: 267 },
      { title: "The Happiest Man in London", seconds: 261 },
    ],
    demo: christmasCarolDemo,
    demoEnd: {
      es: "¿Qué le va a pasar a Scrooge esta noche?",
      en: "What will happen to Scrooge tonight?",
    },
    related: ["alice-a2", "treasure-island-a2", "jungle-book-a2", "romeo-and-juliet-a2"],
  },
  {
    item: libraryItem("great-gatsby-b1"),
    slug: "the-great-gatsby-b1",
    nameEs: "El gran Gatsby",
    published: 1925,
    work: { es: "la novela", en: "novel" },
    hasFullBook: false,
    chapters: [
      { title: "The Green Light", seconds: 411 },
      { title: "The Valley of Ashes", seconds: 419 },
      { title: "The Party", seconds: 428 },
      { title: "Gatsby's Story", seconds: 411 },
      { title: "Tea at Nick's House", seconds: 434 },
      { title: "The Hottest Day", seconds: 462 },
      { title: "Boats Against the Current", seconds: 421 },
    ],
    demo: greatGatsbyDemo,
    demoEnd: { es: "¿Quién es Jay Gatsby?", en: "Who is Jay Gatsby?" },
    related: ["pride-and-prejudice-b1", "dorian-gray-b1", "wuthering-heights-b1", "little-women-b1"],
  },
  {
    item: libraryItem("pride-and-prejudice-b1"),
    slug: "pride-and-prejudice-b1",
    nameEs: "Orgullo y prejuicio",
    published: 1813,
    work: { es: "la novela", en: "novel" },
    hasFullBook: false,
    chapters: [
      { title: "The Man Who Would Not Dance", seconds: 403 },
      { title: "Muddy Shoes", seconds: 383 },
      { title: "A Charming Stranger", seconds: 375 },
      { title: "Mr Collins Chooses a Wife", seconds: 352 },
      { title: "An Unexpected Question", seconds: 394 },
      { title: "The House in Derbyshire", seconds: 388 },
      { title: "The Same Question Again", seconds: 383 },
    ],
    demo: prideAndPrejudiceDemo,
    demoEnd: {
      es: "¿Encontrará su mamá un esposo para Jane?",
      en: "Will Jane's mother find her a husband?",
    },
    related: ["emma-b1", "great-gatsby-b1", "jane-eyre-b1", "little-women-b1"],
  },
];

/** The page of a library book in a language, if it has one */
export const bookPagePath = (id: string, lang: Lang) => {
  const page = bookPages.find((p) => p.item.id === id);
  return page ? `${libraryPath[lang]}${page.slug}/` : undefined;
};

// "5 min" (a chapter) or "25 min" (the book); same rounding as the library
export const minutes = (seconds: number) =>
  `${Math.max(1, Math.round(seconds / 60))} min`;
