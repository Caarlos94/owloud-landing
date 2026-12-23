// ─── About page copy in both languages ───────────────────────────────────────
// Rendered by components/About.astro, which src/pages/nosotros.astro (Spanish)
// and src/pages/en/about-us.astro (English) share. The catalog figures come
// from data/library.ts, never typed here. Keep every claim checkable: no
// user counts or promises the app can't back.

import type { Lang } from "./ui";

const es = {
  metaTitle: "Nosotros: el equipo que hace Owloud",
  metaDescription:
    "Quién hace Owloud y cómo: cuentos y audiolibros en inglés escritos, narrados y revisados para cada nivel, del A1 al C1.",
  breadcrumbHome: "Inicio",
  breadcrumb: "Nosotros",

  // ─── Hero ───
  heroTitle: "Aprende inglés con historias que no vas a querer dejar",
  heroText:
    "Owloud es una app para iPhone que te enseña inglés con cuentos y audiolibros a tu nivel. La hacemos para quienes hablan español y quieren entender el inglés de verdad, no solo pasar ejercicios.",

  // ─── Why ───
  whyTitle: "Por qué existe Owloud",
  whyText:
    "Mucha gente estudia inglés durante años y aun así le cuesta entenderlo cuando lo escucha. Las apps de ejercicios enseñan palabras sueltas. Nosotros creemos que el oído se entrena escuchando historias completas, a tu nivel y con el texto delante. Quieres saber qué pasa después, y así sigues escuchando.",

  // ─── How we do it: three cards on each story, one on the daily practice ───
  craftTitle: "Cómo lo hacemos",
  craftCards: [
    {
      role: "write",
      title: "Escrito para tu nivel",
      text: "Cada cuento se escribe para un nivel del MCER, del A1 al C1: las palabras y el largo de las frases van con ese nivel.",
    },
    {
      role: "voice",
      title: "Narrado a tu ritmo",
      text: "La voz va a la velocidad de cada nivel, con una pausa entre frases para que te dé tiempo de seguirla.",
    },
    {
      role: "check",
      title: "Revisado antes de salir",
      text: "Revisamos el texto y el audio de cada cuento antes de publicarlo, y corregimos lo que nos reportan desde la app.",
    },
    {
      role: "daily",
      title: "Contigo cada día",
      text: "Repasas tus palabras con tarjetas de repetición espaciada, te recordamos practicar a la hora en que sueles hacerlo y ves tu racha y las palabras que ya aprendiste.",
    },
  ],
  statBooks: "libros",
  statStories: "historias cortas",
  statHours: "horas de audio",
  statLevels: "niveles",

  // ─── Who we are ───
  teamTitle: "Quiénes somos",
  teamText:
    "Somos el equipo que hace Owloud. La app salió en el App Store en septiembre de 2026, y desde entonces seguimos sumando cuentos y libros y mejorándola con lo que nos escriben quienes la usan.",
  teamContact: "¿Tienes una idea o encontraste un error? Escríbenos a",
  teamFollow: "También estamos en",

  // ─── Closing call to action ───
  ctaTitle: "Escucha tu primer cuento hoy",
  ctaText: "Descarga Owloud y empieza con una historia a tu nivel, gratis.",
};

// `typeof es` makes TypeScript flag a key missing from the English copy
const en: typeof es = {
  metaTitle: "About us: the team that makes Owloud",
  metaDescription:
    "Who makes Owloud and how: English stories and audiobooks written, narrated and checked for each level, from A1 to C1.",
  breadcrumbHome: "Home",
  breadcrumb: "About us",

  heroTitle: "Learn English with stories you won't want to stop",
  heroText:
    "Owloud is an iPhone app that teaches you English with stories and audiobooks at your level. We started it for Spanish speakers, and today it also comes in Portuguese, French, Italian, Japanese, Korean and Traditional Chinese. It's for anyone who wants to truly understand English, not just get through exercises.",

  whyTitle: "Why Owloud exists",
  whyText:
    "Many people study English for years and still find it hard to understand when they hear it. Exercise apps teach words one at a time. We believe your ear learns by listening to whole stories, at your level, with the text in front of you. You want to know what happens next, so you keep listening.",

  craftTitle: "How we do it",
  craftCards: [
    {
      role: "write",
      title: "Written for your level",
      text: "Each story is written for one CEFR level, from A1 to C1: the words and the length of the sentences match that level.",
    },
    {
      role: "voice",
      title: "Narrated at your pace",
      text: "The voice goes at each level's speed, with a pause between sentences so you have time to follow along.",
    },
    {
      role: "check",
      title: "Checked before it's out",
      text: "We check the text and the audio of every story before we publish it, and fix what people report from the app.",
    },
    {
      role: "daily",
      title: "With you every day",
      text: "You review your words with spaced-repetition flashcards, we remind you to practice at the time you usually do, and you see your streak and the words you've learned.",
    },
  ],
  statBooks: "books",
  statStories: "short stories",
  statHours: "hours of audio",
  statLevels: "levels",

  teamTitle: "Who we are",
  teamText:
    "We're the team behind Owloud. The app came out on the App Store in September 2026, and since then we've kept adding stories and books and improving it with what the people who use it tell us.",
  teamContact: "Have an idea, or found a mistake? Write to us at",
  teamFollow: "You'll also find us on",

  ctaTitle: "Hear your first story today",
  ctaText: "Download Owloud and start with a story at your level, for free.",
};

export const about: Record<Lang, typeof es> = { es, en };
