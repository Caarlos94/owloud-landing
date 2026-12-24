// ─── A book page's copy (components/BookDetail.astro) ───────────────────────
// The pages themselves are listed in data/bookPages.ts. The level names and
// their one-line descriptions come from the library's copy.

import { minutes, publishedText, type BookPage } from "../data/bookPages";
import type { Level } from "../data/library";
import { library } from "./library";
import type { Lang } from "./ui";

// The author as the Spanish copy names him: Homero, not Homer
const authorEs = (b: BookPage) => b.authorEs ?? b.item.author;

// "Short sentences…" → "short sentences…", to follow a colon
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

// "between 5 and 6 minutes": the shortest and the longest chapter
const chapterRange = (book: BookPage) => {
  const lengths = book.chapters.map((c) => Math.round(c.seconds / 60));
  return [Math.min(...lengths), Math.max(...lengths)];
};

const es = {
  metaTitle: (b: BookPage) =>
    `${b.item.title} en inglés (${b.item.level}): audiolibro con texto · Owloud`,
  metaDescription: (b: BookPage) =>
    `Escucha ${b.item.title}, de ${authorEs(b)}, en inglés fácil (nivel ${b.item.level}): ${b.chapters.length} capítulos, unos ${minutes(b.item.seconds)}, con el texto que se ilumina mientras escuchas. El capítulo 1 es gratis.`,
  breadcrumb: "Ruta",
  coverAlt: (title: string) => `Portada de ${title}`,
  heroAccent: "en inglés fácil",
  // Its Spanish title when it has one ("Peter Pan" doesn't), or the year
  byline: (b: BookPage) =>
    b.nameEs
      ? `${authorEs(b)} · en español, «${b.nameEs}»`
      : `${authorEs(b)} · ${publishedText(b, "es")}`,
  statLevel: (level: Level) => `Nivel ${library.es.levelNames[level].toLowerCase()}`,
  statChapters: "Capítulos",
  statTotal: "En total",
  statFree: "Gratis",
  statFreeLabel: "El capítulo 1",
  demoTitle: "Escucha cómo empieza",
  demoText: (seconds: number) =>
    `Los primeros ${seconds} segundos del capítulo 1, como suenan en la app. Toca cualquier palabra para ver su traducción.`,
  chaptersTitle: "Los capítulos",
  free: "Gratis",
  withPro: "Con Owloud Pro",
  faqTitle: "Preguntas frecuentes",
  // The questions each page answers, in its FAQ and its FAQPage data
  faq: (b: BookPage) => {
    const { item } = b;
    const [shortest, longest] = chapterRange(b);
    return [
      {
        q: `¿Qué nivel de inglés necesito para ${item.title}?`,
        a: `Un nivel ${item.level} (${library.es.levelNames[item.level].toLowerCase()}): ${lowerFirst(library.es.levelTexts[item.level])} Si alguna palabra no la conoces, la tocas y ves su traducción sin dejar de escuchar.`,
      },
      {
        q: "¿Cuánto dura?",
        a: `${b.chapters.length} capítulos, unos ${minutes(item.seconds)} en total. Cada capítulo dura entre ${shortest} y ${longest} minutos.`,
      },
      {
        q: "¿Es gratis?",
        a: "El capítulo 1 es gratis. El libro entero viene con Owloud Pro, y el plan anual tiene 3 días de prueba gratis.",
      },
      {
        q: "¿Es el libro original?",
        a:
          // "la novela … reescrita", "el cuento … reescrito"
          `Es una adaptación: ${b.work.es} de ${authorEs(b)} (${publishedText(b, "es")}) ${b.work.es.startsWith("el ") ? "reescrito" : "reescrita"} en un inglés más sencillo.` +
          (b.hasFullBook
            ? " Si ya tienes un nivel B2, en Owloud también está el texto completo original."
            : ""),
      },
    ];
  },
  relatedTitle: (level: Level) => `Más clásicos de nivel ${level}`,
  relatedAll: "Ver toda la biblioteca",
  ctaTitle: "Sigue la historia en Owloud",
  ctaText: "El capítulo 1 es gratis. Descarga la app y escucha cómo sigue.",
};

const en: typeof es = {
  metaTitle: (b) =>
    `${b.item.title} in easy English (${b.item.level}): audiobook with text · Owloud`,
  metaDescription: (b) =>
    `Listen to ${b.item.title} by ${b.item.author} in easy English (${b.item.level} level): ${b.chapters.length} chapters, about ${minutes(b.item.seconds)}, with the text lighting up as you listen. Chapter 1 is free.`,
  breadcrumb: "Breadcrumb",
  coverAlt: (title) => `Cover of ${title}`,
  heroAccent: "in easy English",
  byline: (b) => `${b.item.author} · ${publishedText(b, "en")}`,
  statLevel: (level) => `${library.en.levelNames[level]} level`,
  statChapters: "Chapters",
  statTotal: "In total",
  statFree: "Free",
  statFreeLabel: "Chapter 1",
  demoTitle: "Hear how it begins",
  demoText: (seconds) =>
    `The first ${seconds} seconds of chapter 1, as they sound in the app. Tap any word to see its translation.`,
  chaptersTitle: "Chapters",
  free: "Free",
  withPro: "With Owloud Pro",
  faqTitle: "Frequently asked questions",
  faq: (b) => {
    const { item } = b;
    const [shortest, longest] = chapterRange(b);
    return [
      {
        q: `What level of English do I need for ${item.title}?`,
        a: `${item.level} (${library.en.levelNames[item.level].toLowerCase()}): ${lowerFirst(library.en.levelTexts[item.level])} If you don't know a word, tap it to see its translation without stopping the audio.`,
      },
      {
        q: "How long is it?",
        a: `${b.chapters.length} chapters, about ${minutes(item.seconds)} in total. Each chapter takes between ${shortest} and ${longest} minutes.`,
      },
      {
        q: "Is it free?",
        a: "Chapter 1 is free. The whole book comes with Owloud Pro, and the yearly plan has a 3-day free trial.",
      },
      {
        q: "Is it the original book?",
        a:
          // "Homer's 1865 novel", or with an era "Homer's epic poem (8th century BC)"
          `It's an adaptation: ${item.author}'s ${
            typeof b.published === "number"
              ? `${b.published} ${b.work.en}`
              : `${b.work.en} (${b.published.en})`
          }, rewritten in simpler English.` +
          (b.hasFullBook
            ? " If your level is already B2, Owloud also has the complete original text."
            : ""),
      },
    ];
  },
  relatedTitle: (level) => `More ${level} classics`,
  relatedAll: "See the whole library",
  ctaTitle: "Follow the story in Owloud",
  ctaText: "Chapter 1 is free. Download the app and hear what happens next.",
};

export const book: Record<Lang, typeof es> = { es, en };
