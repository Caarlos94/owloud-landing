// ─── Book pages: one page per book, at /biblioteca/<slug>/ and /en/library/<slug>/
// So a search for a book (or an AI asked about it) finds Owloud. There's one
// for every adaptation and every complete classic. Each page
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
  translated?: boolean; // a classic read in an English translation (Le Petit Prince)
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

  // ─── The complete classics, by level ───
  // ─── B1 ───
  "alice-wonderland": {
    slug: "alice-in-wonderland-b1",
    nameEs: "Alicia en el país de las maravillas",
    published: 1865,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Seguirá Alicia al conejo blanco?",
      en: "Will Alice follow the white rabbit?",
    },
  },
  "wizard-of-oz": {
    slug: "the-wonderful-wizard-of-oz-b1",
    nameEs: "El maravilloso mago de Oz",
    published: 1900,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué le pasará a esta casita cuando llegue el ciclón?",
      en: "What will happen to this little house when the cyclone comes?",
    },
  },
  "danny-meadow-mouse": {
    slug: "the-adventures-of-danny-meadow-mouse-b1",
    published: 1915,
    work: { es: "el libro infantil", en: "children's book" },
    demoEnd: {
      es: "¿Qué preocupa tanto a Danny?",
      en: "What is Danny so worried about?",
    },
  },
  "old-mother-west-wind": {
    slug: "old-mother-west-wind-b1",
    published: 1910,
    work: { es: "el libro de cuentos", en: "story collection" },
    demoEnd: {
      es: "¿Qué sale de la bolsa?",
      en: "What comes out of the bag?",
    },
  },
  "the-little-prince": {
    slug: "the-little-prince-b1",
    nameEs: "El principito",
    original: "Le Petit Prince",
    published: 1943,
    work: { es: "la novela corta", en: "novella" },
    translated: true,
    demoEnd: {
      es: "¿Qué dibujó, y qué vieron los adultos?",
      en: "What did he draw, and what did the grown-ups see?",
    },
  },
  "velveteen-rabbit": {
    slug: "the-velveteen-rabbit-b1",
    nameEs: "El conejo de terciopelo",
    published: 1922,
    work: { es: "el cuento", en: "story" },
    demoEnd: {
      es: "¿Cómo puede un juguete volverse real?",
      en: "How can a toy become real?",
    },
  },
  // ─── B2 ───
  "the-time-machine": {
    slug: "the-time-machine-b2",
    nameEs: "La máquina del tiempo",
    published: 1895,
    work: { es: "la novela corta", en: "novella" },
    demoEnd: {
      es: "¿Qué idea tan extraña les va a explicar?",
      en: "What strange idea is he about to explain?",
    },
  },
  "christmas-carol": {
    slug: "a-christmas-carol-b2",
    nameEs: "Cuento de Navidad",
    published: 1843,
    work: { es: "la novela corta", en: "novella" },
    demoEnd: {
      es: "Si Marley está muerto, ¿por qué el narrador insiste tanto?",
      en: "If Marley is dead, why does the narrator keep saying so?",
    },
  },
  "the-invisible-man": {
    slug: "the-invisible-man-b2",
    nameEs: "El hombre invisible",
    published: 1897,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Quién es este extraño que esconde la cara?",
      en: "Who is this stranger who hides his face?",
    },
  },
  "peter-pan": {
    slug: "peter-pan-b2",
    original: "Peter and Wendy",
    published: 1911,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Y el único niño que nunca crece?",
      en: "And the one child who never grows up?",
    },
  },
  "the-monkeys-paw": {
    slug: "the-monkeys-paw-b2",
    nameEs: "La pata de mono",
    published: 1902,
    work: { es: "el cuento", en: "short story" },
    demoEnd: {
      es: "¿Qué tiene que ver una pata de mono con esta familia?",
      en: "What does a monkey's paw have to do with this family?",
    },
  },
  "jungle-book": {
    slug: "the-jungle-book-b2",
    nameEs: "El libro de la selva",
    published: 1894,
    work: { es: "el libro de cuentos", en: "story collection" },
    demoEnd: {
      es: "¿Qué encontrarán los lobos esta noche en la selva?",
      en: "What will the wolves find in the jungle tonight?",
    },
  },
  "aesop-fables": {
    slug: "aesops-fables-b2",
    nameEs: "Fábulas de Esopo",
    authorEs: "Esopo",
    published: { es: "siglo VI a. C.", en: "6th century BC" },
    work: { es: "las fábulas", en: "fables" },
    translated: true,
    demoEnd: {
      es: "¿Le gustará al ratón de ciudad la vida del campo?",
      en: "Will the town mouse like life in the country?",
    },
  },
  // ─── C1 ───
  "the-canterville-ghost": {
    slug: "the-canterville-ghost-c1",
    nameEs: "El fantasma de Canterville",
    published: 1887,
    work: { es: "la novela corta", en: "novella" },
    demoEnd: {
      es: "¿Por qué nadie quiere vivir en esa casa?",
      en: "Why won't anyone live in that house?",
    },
  },
  "from-the-heart": {
    slug: "out-from-the-heart-c1",
    published: 1904,
    work: { es: "el libro", en: "book" },
    demoEnd: {
      es: "¿Cómo cambian tus pensamientos tu vida?",
      en: "How do your thoughts shape your life?",
    },
  },
  "tom-sawyer": {
    slug: "the-adventures-of-tom-sawyer-c1",
    nameEs: "Las aventuras de Tom Sawyer",
    published: 1876,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Dónde se esconde Tom?",
      en: "Where is Tom hiding?",
    },
  },
  "white-fang": {
    slug: "white-fang-c1",
    nameEs: "Colmillo Blanco",
    published: 1906,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué espera a quien cruce esta tierra helada?",
      en: "What waits for anyone who crosses this frozen land?",
    },
  },
  "call-of-the-wild": {
    slug: "the-call-of-the-wild-c1",
    nameEs: "El llamado de la selva",
    published: 1903,
    work: { es: "la novela", en: "novel" },
    demoEnd: {
      es: "¿Qué tiene que ver el oro con un perro como Buck?",
      en: "What does gold have to do with a dog like Buck?",
    },
  },
};

// A row of the chapter list. A long chapter is split into parts, each on
// its own row under the chapter's number, as in the app: 1 · Part 1, 1 · Part 2
export interface ChapterRow {
  number: number;
  part?: number;
  title: string;
  seconds: number;
}

export interface BookPage extends PageInfo {
  item: LibraryItem;
  // The same book's other version in the library, if any: an adaptation's
  // complete original, or the adaptation of a complete classic
  pair?: LibraryItem;
  chapters: ChapterRow[];
  chapterCount: number; // chapters, not rows: a split one counts once
  splitFirst: number; // the parts chapter 1 comes in, 0 when it's whole
  demo: Demo;
  related: string[]; // library ids, same level and kind
}

// The 4 books of its kind that come after it at its level, in the library's
// order, starting over at the end, so each page links to different books
const relatedTo = (item: LibraryItem) => {
  const shelf = libraryItems
    .filter((i) => i.kind === item.kind && i.level === item.level)
    .toSorted((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const at = shelf.findIndex((i) => i.id === item.id);
  const count = Math.min(4, shelf.length - 1);
  return Array.from({ length: count }, (_, n) => shelf[(at + n + 1) % shelf.length].id);
};

const pairOf = (item: LibraryItem) =>
  item.kind === "adaptation"
    ? libraryItems.find((i) => i.id === item.fullBookId)
    : libraryItems.find((i) => i.fullBookId === item.id);

// Numbers the rows as the app does: a part after the first keeps its
// chapter's number
const numbered = (list: NonNullable<LibraryItem["chapterList"]>): ChapterRow[] => {
  let laterParts = 0;
  return list.map((row, i) => {
    if ((row.part ?? 1) > 1) laterParts += 1;
    return { ...row, number: i + 1 - laterParts };
  });
};

export const bookPages: BookPage[] = Object.entries(pages).map(([id, info]) => {
  const item = libraryItem(id);
  const demo = demos[id];
  if (!demo) throw new Error(`No clip for ${id}: add it to scripts/build-demo.mjs`);
  const chapters = numbered(item.chapterList ?? []);
  return {
    ...info,
    item,
    pair: pairOf(item),
    chapters,
    chapterCount: chapters.filter((c) => (c.part ?? 1) === 1).length,
    splitFirst: chapters.filter((c) => c.number === 1 && c.part).length,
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

// A book of an hour and a half or more, to the nearest half hour: [2, true]
// is 2½ hours. Shorter ones are undefined, and go in minutes ("78 min").
export const hours = (seconds: number): [number, boolean] | undefined => {
  if (seconds < 90 * 60) return undefined;
  const halves = Math.round(seconds / 1800);
  return [Math.floor(halves / 2), halves % 2 === 1];
};

// The book's length for its stats: "45 min" or "2½ h"
export const bookLength = (seconds: number) => {
  const h = hours(seconds);
  return h ? `${h[0]}${h[1] ? "½" : ""} h` : minutes(seconds);
};
