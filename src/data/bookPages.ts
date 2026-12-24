// ─── Book pages: one page per book, at /biblioteca/<slug>/ and /en/library/<slug>/
// So a search for a book (or an AI asked about it) finds Owloud. Each page
// plays the opening of chapter 1 with its karaoke text, lists the chapters and
// answers the usual questions. What a page adds to its library.json entry
// lives here; the chapters come from library.json (the `chapters` table), the
// clip from scripts/build-demo.mjs (src/data/demos/, public/demo/). The pages'
// copy is in i18n/book.ts.

import { libraryItem, libraryItems, type LibraryItem } from "./library";
import homeDemo from "./demo.json";
import { libraryPath, type Lang } from "../i18n/ui";

// A listening demo's data, as scripts/build-demo.mjs writes it: each word is
// [text, start, end, key], the key naming its translation in entries
export type Demo = Omit<typeof homeDemo, "entries"> & {
  entries: Record<string, { pos: string; tr: Record<string, string> }>;
};

// Every book's clip, by book id. The home's is Alice's, so her page reuses it.
const demos: Record<string, Demo> = Object.fromEntries(
  [
    homeDemo as Demo,
    ...Object.values(
      import.meta.glob<Demo>("./demos/*.json", { eager: true, import: "default" }),
    ),
  ].map((demo) => [demo.book, demo]),
);

// What each page says that the app's data doesn't
interface PageInfo {
  slug: string; // the page's address, /biblioteca/<slug>/
  nameEs?: string; // its Spanish title, when it isn't the English one
  authorEs?: string; // the author's Spanish name, when it has one (Homer → Homero)
  original?: string; // the original work's own title, when the library's differs
  // the original's year, or its era when it has none (the Odyssey)
  published: number | Record<Lang, string>;
  work: Record<Lang, string>; // what the original is: "la novela", "novel"
  demoEnd: Record<Lang, string>; // the question when the clip ends
}

const pages: Record<string, PageInfo> = {
  // ─── A2 ───
  "alice-a2": {
    slug: "alice-in-wonderland-a2",
    nameEs: "Alicia en el país de las maravillas",
    original: "Alice's Adventures in Wonderland",
    published: 1865,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿A dónde va el Conejo Blanco con tanta prisa?",
      en: "Where is the White Rabbit hurrying to?",
    },
  },
  "speckled-band-a2": {
    slug: "the-speckled-band-a2",
    nameEs: "La banda moteada",
    original: "The Adventure of the Speckled Band",
    published: 1892,
    work: { es: "el cuento", en: "short story" },
    demoEnd: {
      es: "¿Por qué vino la joven a ver a Holmes tan temprano?",
      en: "Why has the young lady come to see Holmes so early?",
    },
  },
  "peter-pan-a2": {
    slug: "peter-pan-a2",
    original: "Peter and Wendy",
    published: 1911,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Quién es el niño que entró volando por la ventana?",
      en: "Who is the boy who flew in through the window?",
    },
  },
  "jungle-book-a2": {
    slug: "the-jungle-book-a2",
    nameEs: "El libro de la selva",
    published: 1894,
    work: { es: "el libro de cuentos", en: "story collection" },
    demoEnd: {
      es: "¿Qué pasará cuando llegue el tigre?",
      en: "What will happen when the tiger comes?",
    },
  },
  "treasure-island-a2": {
    slug: "treasure-island-a2",
    nameEs: "La isla del tesoro",
    published: 1883,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Quién es el viejo marinero de la cicatriz?",
      en: "Who is the old sailor with the scar?",
    },
  },
  "around-the-world-a2": {
    slug: "around-the-world-in-80-days-a2",
    nameEs: "La vuelta al mundo en 80 días",
    original: "Le Tour du monde en quatre-vingts jours",
    published: 1872,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué apuesta hará el señor Fogg?",
      en: "What bet will Mr Fogg make?",
    },
  },
  "christmas-carol-a2": {
    slug: "a-christmas-carol-a2",
    nameEs: "Cuento de Navidad",
    published: 1843,
    work: { es: "la novela corta", en: "novella" },
    demoEnd: {
      es: "¿Qué le va a pasar a Scrooge esta noche?",
      en: "What will happen to Scrooge tonight?",
    },
  },
  "robinson-crusoe-a2": {
    slug: "robinson-crusoe-a2",
    published: 1719,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Le hará caso Robinson a su padre?",
      en: "Will Robinson listen to his father?",
    },
  },
  "romeo-and-juliet-a2": {
    slug: "romeo-and-juliet-a2",
    nameEs: "Romeo y Julieta",
    published: 1597,
    work: { es: "la obra de teatro", en: "play" },
    demoEnd: {
      es: "¿Quién es la chica de la fiesta?",
      en: "Who is the girl at the party?",
    },
  },
  "tom-sawyer-a2": {
    slug: "the-adventures-of-tom-sawyer-a2",
    nameEs: "Las aventuras de Tom Sawyer",
    published: 1876,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿En qué lío se meterá Tom hoy?",
      en: "What trouble will Tom get into today?",
    },
  },
  "baskervilles-a2": {
    slug: "the-hound-of-the-baskervilles-a2",
    nameEs: "El sabueso de los Baskerville",
    original: "The Hound of the Baskervilles",
    published: 1902,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué secreto guarda ese papel viejo?",
      en: "What secret is in that old paper?",
    },
  },
  "war-of-the-worlds-a2": {
    slug: "the-war-of-the-worlds-a2",
    nameEs: "La guerra de los mundos",
    published: 1898,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué plan tienen los marcianos para la Tierra?",
      en: "What is the Martians' plan for Earth?",
    },
  },
  "beauty-and-the-beast-a2": {
    slug: "beauty-and-the-beast-a2",
    nameEs: "La bella y la bestia",
    original: "La Belle et la Bête",
    published: 1756,
    work: { es: "el cuento de hadas", en: "fairy tale" },
    demoEnd: {
      es: "¿Y cómo es la hija menor?",
      en: "And what is the youngest daughter like?",
    },
  },
  // ─── B1 ───
  "dracula-b1": {
    slug: "dracula-b1",
    nameEs: "Drácula",
    published: 1897,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué le espera a Jonathan en el castillo?",
      en: "What is waiting for Jonathan at the castle?",
    },
  },
  "jekyll-hyde-b1": {
    slug: "dr-jekyll-and-mr-hyde-b1",
    nameEs: "El extraño caso del doctor Jekyll y el señor Hyde",
    original: "Strange Case of Dr Jekyll and Mr Hyde",
    published: 1886,
    work: { es: "la novela corta", en: "novella" },
    demoEnd: {
      es: "¿Qué historia esconde esa puerta?",
      en: "What story is behind that door?",
    },
  },
  "great-gatsby-b1": {
    slug: "the-great-gatsby-b1",
    nameEs: "El gran Gatsby",
    published: 1925,
    work: { es: "la novela", en: "novel" },
    demoEnd: { es: "¿Quién es Jay Gatsby?", en: "Who is Jay Gatsby?" },
  },
  "pride-and-prejudice-b1": {
    slug: "pride-and-prejudice-b1",
    nameEs: "Orgullo y prejuicio",
    published: 1813,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Encontrará su mamá un esposo para Jane?",
      en: "Will Jane's mother find her a husband?",
    },
  },
  "wuthering-heights-b1": {
    slug: "wuthering-heights-b1",
    nameEs: "Cumbres borrascosas",
    published: 1847,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué les pasó a los niños Earnshaw?",
      en: "What happened to the Earnshaw children?",
    },
  },
  "jane-eyre-b1": {
    slug: "jane-eyre-b1",
    published: 1847,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué será de Jane en esa casa?",
      en: "What will become of Jane in that house?",
    },
  },
  "frankenstein-b1": {
    slug: "frankenstein-b1",
    original: "Frankenstein; or, The Modern Prometheus",
    published: 1818,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué hacía este hombre solo en el hielo?",
      en: "What was this man doing alone on the ice?",
    },
  },
  "the-odyssey-b1": {
    slug: "the-odyssey-b1",
    nameEs: "La Odisea",
    authorEs: "Homero",
    published: { es: "siglo VIII a. C.", en: "8th century BC" },
    work: { es: "la epopeya", en: "epic poem" },
    demoEnd: {
      es: "¿Qué truco usará Odiseo para volver a casa?",
      en: "What trick will Odysseus use to get home?",
    },
  },
  "dorian-gray-b1": {
    slug: "the-picture-of-dorian-gray-b1",
    nameEs: "El retrato de Dorian Gray",
    published: 1890,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Quién es el joven del retrato?",
      en: "Who is the young man in the portrait?",
    },
  },
  "little-women-b1": {
    slug: "little-women-b1",
    nameEs: "Mujercitas",
    published: 1868,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Cómo será la Navidad de las cuatro hermanas?",
      en: "What will Christmas be like for the four sisters?",
    },
  },
  "emma-b1": {
    slug: "emma-b1",
    published: 1815,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué pasó con la señorita Taylor?",
      en: "What happened to Miss Taylor?",
    },
  },
  "monte-cristo-b1": {
    slug: "the-count-of-monte-cristo-b1",
    nameEs: "El conde de Montecristo",
    original: "Le Comte de Monte-Cristo",
    published: 1844,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué pasó en el barco?",
      en: "What happened on the ship?",
    },
  },
  "phantom-of-the-opera-b1": {
    slug: "the-phantom-of-the-opera-b1",
    nameEs: "El fantasma de la ópera",
    original: "Le Fantôme de l'Opéra",
    published: 1910,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Quién es el fantasma?",
      en: "Who is the ghost?",
    },
  },
  "don-quixote-b1": {
    slug: "don-quixote-b1",
    nameEs: "Don Quijote de la Mancha",
    original: "El ingenioso hidalgo don Quijote de la Mancha",
    published: 1605,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué pasó de verdad con su amo?",
      en: "What really happened with his master?",
    },
  },
  "les-miserables-b1": {
    slug: "les-miserables-b1",
    nameEs: "Los miserables",
    published: 1862,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Quién es Jean Valjean?",
      en: "Who is Jean Valjean?",
    },
  },
};

export interface BookPage extends PageInfo {
  item: LibraryItem;
  hasFullBook: boolean; // the complete original is in the library too (B2)
  chapters: { title: string; seconds: number }[];
  demo: Demo;
  related: string[]; // library ids, same level
}

// The 4 adaptations that come after it at its level, in the library's order,
// starting over at the end, so each page links to different books
const relatedTo = (item: LibraryItem) => {
  const shelf = libraryItems
    .filter((i) => i.kind === "adaptation" && i.level === item.level)
    .toSorted((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const at = shelf.findIndex((i) => i.id === item.id);
  const count = Math.min(4, shelf.length - 1);
  return Array.from({ length: count }, (_, n) => shelf[(at + n + 1) % shelf.length].id);
};

export const bookPages: BookPage[] = Object.entries(pages).map(([id, info]) => {
  const item = libraryItem(id);
  const demo = demos[id];
  if (!demo) throw new Error(`No clip for ${id}: add it to scripts/build-demo.mjs`);
  return {
    ...info,
    item,
    hasFullBook: item.fullBook ?? false,
    chapters: item.chapterList ?? [],
    demo,
    related: relatedTo(item),
  };
});

// "1865", or "siglo VIII a. C." for a work with no year
export const publishedText = (book: PageInfo, lang: Lang) =>
  typeof book.published === "number" ? String(book.published) : book.published[lang];

/** The page of a library book in a language, if it has one */
export const bookPagePath = (id: string, lang: Lang) => {
  const info = pages[id];
  return info ? `${libraryPath[lang]}${info.slug}/` : undefined;
};

// "5 min" (a chapter) or "25 min" (the book); same rounding as the library
export const minutes = (seconds: number) =>
  `${Math.max(1, Math.round(seconds / 60))} min`;
