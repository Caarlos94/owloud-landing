// ─── A book page's copy (components/BookDetail.astro) ───────────────────────
// The pages themselves are listed in data/bookPages.ts. The level names and
// their one-line descriptions come from the library's copy. An adaptation
// is "in easy English"; a complete classic is read as it was written.

import {
  bookPagePath,
  hours,
  minutes,
  publishedText,
  type BookPage,
} from "../data/bookPages";
import type { Level } from "../data/library";
import { library } from "./library";
import type { Lang } from "./ui";

// The author as the Spanish copy names him: Homero, not Homer
const authorEs = (b: BookPage) => b.authorEs ?? b.item.author;

// "Short sentences…" → "short sentences…", to follow a colon
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

// "between 5 and 6 minutes": the shortest and the longest row (a part of a
// split chapter is one sitting, like a chapter)
const rowRange = (book: BookPage) => {
  const lengths = book.chapters.map((c) => Math.round(c.seconds / 60));
  return [Math.min(...lengths), Math.max(...lengths)];
};

const isClassic = (b: BookPage) => b.item.kind === "classic";
// The whole book is one chapter, in parts: The Velveteen Rabbit
const onePiece = (b: BookPage) => b.chapterCount === 1 && b.splitFirst > 0;

// The other version's page, for the FAQ's link
const pairLink = (b: BookPage, lang: Lang) =>
  b.pair && bookPagePath(b.pair.id, lang);

const es = {
  metaTitle: (b: BookPage) =>
    `${b.item.title} en inglés (${b.item.level}): audiolibro con texto · Owloud`,
  metaDescription: (b: BookPage) =>
    `Escucha ${b.item.title}, de ${authorEs(b)}, ${isClassic(b) ? "en inglés y sin adaptar" : "en inglés fácil"} (nivel ${b.item.level}): ${es.chapterCount(b)}, ${es.length(b.item.seconds)}, con el texto que se ilumina mientras escuchas. ${es.freeSentence(b)}`,
  breadcrumb: "Ruta",
  coverAlt: (title: string) => `Portada de ${title}`,
  heroAccent: (b: BookPage) => (isClassic(b) ? "clásico original en inglés" : "en inglés fácil"),
  // Its Spanish title when it has one ("Peter Pan" doesn't), or the year
  byline: (b: BookPage) =>
    b.nameEs
      ? `${authorEs(b)} · en español, «${b.nameEs}»`
      : `${authorEs(b)} · ${publishedText(b, "es")}`,
  // "7 capítulos", or "un solo capítulo en 3 partes"
  chapterCount: (b: BookPage) =>
    onePiece(b)
      ? `un solo capítulo en ${b.splitFirst} partes`
      : `${b.chapterCount} capítulos`,
  // "unos 45 min", "una hora y media", "unas 2 horas y media"
  length: (seconds: number) => {
    const h = hours(seconds);
    if (!h) return `unos ${minutes(seconds)}`;
    const half = h[1] ? " y media" : "";
    return h[0] === 1 ? `una hora${half}` : `unas ${h[0]} horas${half}`;
  },
  // What a free user gets: chapter 1, or its first part when it's split
  freeSentence: (b: BookPage) =>
    !b.splitFirst
      ? "El capítulo 1 es gratis."
      : onePiece(b)
        ? "La primera parte es gratis."
        : "La primera parte del capítulo 1 es gratis.",
  statLevel: (level: Level) => `Nivel ${library.es.levelNames[level].toLowerCase()}`,
  statChapters: "Capítulos",
  statParts: "Partes",
  statTotal: "En total",
  statFree: "Gratis",
  statFreeLabel: (b: BookPage) => (b.splitFirst ? "La primera parte" : "El capítulo 1"),
  demoTitle: "Escucha cómo empieza",
  demoText: (seconds: number) =>
    `Los primeros ${seconds} segundos del capítulo 1, como suenan en la app. Toca cualquier palabra para ver su traducción.`,
  chaptersTitle: "Los capítulos",
  part: (n: number) => `Parte ${n}`,
  free: "Gratis",
  withPro: "Con Owloud Pro",
  faqTitle: "Preguntas frecuentes",
  // The questions each page answers, in its FAQ and its FAQPage data. A
  // link goes after the answer on the page only.
  faq: (b: BookPage): { q: string; a: string; link?: { text: string; href: string } }[] => {
    const { item } = b;
    const [shortest, longest] = rowRange(b);
    const link = pairLink(b, "es");
    // "la novela … reescrita", "el cuento … reescrito"; "de el libro" → "del libro"
    const rewritten = b.work.es.startsWith("el ") ? "reescrito" : "reescrita";
    const ofWork = `de ${b.work.es}`.replace(/^de el /, "del ");
    return [
      {
        q: `¿Qué nivel de inglés necesito para ${item.title}?`,
        a: `Un nivel ${item.level} (${library.es.levelNames[item.level].toLowerCase()}): ${lowerFirst(library.es.levelTexts[item.level])} Si alguna palabra no la conoces, la tocas y ves su traducción sin dejar de escuchar.`,
      },
      {
        q: "¿Cuánto dura?",
        a: onePiece(b)
          ? `Un solo capítulo en ${b.splitFirst} partes, ${es.length(item.seconds)} en total. Cada parte dura entre ${shortest} y ${longest} minutos.`
          : `${b.chapterCount} capítulos, ${es.length(item.seconds)} en total. ` +
            (b.splitFirst
              ? `El capítulo 1 viene en ${b.splitFirst} partes; las partes y los capítulos duran entre ${shortest} y ${longest} minutos.`
              : `Cada capítulo dura entre ${shortest} y ${longest} minutos.`),
      },
      {
        q: "¿Es gratis?",
        a: `${es.freeSentence(b)} El libro entero viene con Owloud Pro, y el plan anual tiene 3 días de prueba gratis.`,
      },
      isClassic(b)
        ? {
            q: "¿Es el libro original?",
            a:
              (b.translated
                ? `Es una traducción al inglés ${ofWork} de ${authorEs(b)} (${publishedText(b, "es")}), sin adaptar ni simplificar.`
                : `Sí: es ${b.work.es} de ${authorEs(b)} (${publishedText(b, "es")}) tal como se escribió, sin adaptar ni simplificar.`) +
              (b.pair
                ? ` Si prefieres un inglés más sencillo, también está la versión adaptada de nivel ${b.pair.level}.`
                : ""),
            ...(link && b.pair && { link: { text: `Ver la versión ${b.pair.level}`, href: link } }),
          }
        : {
            q: "¿Es el libro original?",
            a:
              `Es una adaptación: ${b.work.es} de ${authorEs(b)} (${publishedText(b, "es")}) ${rewritten} en un inglés más sencillo.` +
              (b.pair
                ? ` Si ya tienes un nivel ${b.pair.level}, en Owloud también está el texto completo original.`
                : ""),
            ...(link && { link: { text: "Ver el libro original", href: link } }),
          },
    ];
  },
  relatedTitle: (level: Level) => `Más clásicos de nivel ${level}`,
  relatedAll: "Ver toda la biblioteca",
  ctaTitle: "Sigue la historia en Owloud",
  ctaText: (b: BookPage) => `${es.freeSentence(b)} Descarga la app y escucha cómo sigue.`,
};

const en: typeof es = {
  metaTitle: (b) =>
    `${b.item.title} in ${isClassic(b) ? "English" : "easy English"} (${b.item.level}): audiobook with text · Owloud`,
  metaDescription: (b) =>
    `Listen to ${b.item.title} by ${b.item.author} ${isClassic(b) ? "in English, not simplified" : "in easy English"} (${b.item.level} level): ${en.chapterCount(b)}, ${en.length(b.item.seconds)}, with the text lighting up as you listen. ${en.freeSentence(b)}`,
  breadcrumb: "Breadcrumb",
  coverAlt: (title) => `Cover of ${title}`,
  heroAccent: (b) => (isClassic(b) ? "original classic in English" : "in easy English"),
  byline: (b) => `${b.item.author} · ${publishedText(b, "en")}`,
  chapterCount: (b) =>
    onePiece(b) ? `a single chapter in ${b.splitFirst} parts` : `${b.chapterCount} chapters`,
  length: (seconds) => {
    const h = hours(seconds);
    return h ? `about ${h[0]}${h[1] ? "½" : ""} hours` : `about ${minutes(seconds)}`;
  },
  freeSentence: (b) =>
    !b.splitFirst
      ? "Chapter 1 is free."
      : onePiece(b)
        ? "The first part is free."
        : "The first part of chapter 1 is free.",
  statLevel: (level) => `${library.en.levelNames[level]} level`,
  statChapters: "Chapters",
  statParts: "Parts",
  statTotal: "In total",
  statFree: "Free",
  statFreeLabel: (b) => (b.splitFirst ? "The first part" : "Chapter 1"),
  demoTitle: "Hear how it begins",
  demoText: (seconds) =>
    `The first ${seconds} seconds of chapter 1, as they sound in the app. Tap any word to see its translation.`,
  chaptersTitle: "Chapters",
  part: (n) => `Part ${n}`,
  free: "Free",
  withPro: "With Owloud Pro",
  faqTitle: "Frequently asked questions",
  faq: (b) => {
    const { item } = b;
    const [shortest, longest] = rowRange(b);
    const link = pairLink(b, "en");
    // "Homer's 1865 novel", or with an era "Homer's epic poem (8th century BC)"
    const authorsWork = `${item.author}'s ${
      typeof b.published === "number"
        ? `${b.published} ${b.work.en}`
        : `${b.work.en} (${b.published.en})`
    }`;
    return [
      {
        q: `What level of English do I need for ${item.title}?`,
        a: `${item.level} (${library.en.levelNames[item.level].toLowerCase()}): ${lowerFirst(library.en.levelTexts[item.level])} If you don't know a word, tap it to see its translation without stopping the audio.`,
      },
      {
        q: "How long is it?",
        a: onePiece(b)
          ? `A single chapter in ${b.splitFirst} parts, ${en.length(item.seconds)} in total. Each part takes between ${shortest} and ${longest} minutes.`
          : `${b.chapterCount} chapters, ${en.length(item.seconds)} in total. ` +
            (b.splitFirst
              ? `Chapter 1 comes in ${b.splitFirst} parts; the parts and chapters take between ${shortest} and ${longest} minutes each.`
              : `Each chapter takes between ${shortest} and ${longest} minutes.`),
      },
      {
        q: "Is it free?",
        a: `${en.freeSentence(b)} The whole book comes with Owloud Pro, and the yearly plan has a 3-day free trial.`,
      },
      isClassic(b)
        ? {
            q: "Is it the original book?",
            a:
              (b.translated
                ? `It's an English translation of ${authorsWork}, not adapted or simplified.`
                : `Yes: it's ${authorsWork} as it was written, not adapted or simplified.`) +
              (b.pair
                ? ` If you'd like simpler English, there's also an adapted ${b.pair.level} version.`
                : ""),
            ...(link && b.pair && { link: { text: `See the ${b.pair.level} version`, href: link } }),
          }
        : {
            q: "Is it the original book?",
            a:
              `It's an adaptation: ${authorsWork}, rewritten in simpler English.` +
              (b.pair
                ? ` If your level is already ${b.pair.level}, Owloud also has the complete original text.`
                : ""),
            ...(link && { link: { text: "See the original book", href: link } }),
          },
    ];
  },
  relatedTitle: (level) => `More ${level} classics`,
  relatedAll: "See the whole library",
  ctaTitle: "Follow the story in Owloud",
  ctaText: (b) => `${en.freeSentence(b)} Download the app and hear what happens next.`,
};

export const book: Record<Lang, typeof es> = { es, en };
