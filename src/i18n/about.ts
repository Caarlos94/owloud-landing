// ─── About page copy in both languages ───────────────────────────────────────
// Rendered by components/About.astro, which src/pages/nosotros.astro (Spanish)
// and src/pages/en/about-us.astro (English) share. The catalog figures come
// from data/library.ts, never typed here. Keep every claim checkable: no
// user counts or promises the app can't back.

import type { Lang } from "./ui";

const es = {
  metaTitle: "Nosotros: el equipo que hace Owloud",
  metaDescription:
    "Somos un equipo pequeño que hace historias para aprender inglés: cuentos y audiolibros escritos, narrados y revisados para cada nivel, del A1 al C1.",
  breadcrumbHome: "Inicio",
  breadcrumb: "Nosotros",

  // ─── Hero ───
  heroTitle: "Somos un equipo pequeño que hace historias para aprender inglés",
  heroText:
    "Owloud es una app para iPhone que te enseña inglés con cuentos y audiolibros a tu nivel. La hacemos para quienes hablan español y quieren entender el inglés de verdad, no solo pasar ejercicios.",

  // ─── Why ───
  whyTitle: "Por qué existe Owloud",
  whyText:
    "Mucha gente estudia inglés durante años y aun así le cuesta entenderlo cuando lo escucha. Las apps de ejercicios enseñan palabras sueltas. Nosotros creemos que el oído se entrena escuchando historias completas, a tu nivel y con el texto delante.",

  // ─── How we make each story ───
  craftTitle: "Cómo hacemos cada cuento",
  craftCards: [
    {
      role: "write",
      title: "Escrito para tu nivel",
      text: "Cada cuento se escribe para un nivel, del A1 al C1: las palabras y el largo de las frases van con ese nivel.",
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
  ],
  statBooks: "libros",
  statStories: "historias cortas",
  statHours: "horas de audio",
  statLevels: "niveles",

  // ─── Who we are ───
  teamTitle: "Quiénes somos",
  teamText:
    "Somos un equipo pequeño y vamos empezando: Owloud salió en el App Store en agosto de 2026. Seguimos sumando cuentos y libros, y mejoramos la app con lo que nos escriben quienes la usan.",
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
    "We're a small team making stories for learning English: tales and audiobooks written, narrated and checked for each level, from A1 to C1.",
  breadcrumbHome: "Home",
  breadcrumb: "About us",

  heroTitle: "We're a small team making stories for learning English",
  heroText:
    "Owloud is an iPhone app that teaches you English with stories and audiobooks at your level. We started it for Spanish speakers, and today it also comes in Portuguese, French, Italian, Japanese, Korean and Traditional Chinese. It's for anyone who wants to truly understand English, not just get through exercises.",

  whyTitle: "Why Owloud exists",
  whyText:
    "Many people study English for years and still find it hard to understand when they hear it. Exercise apps teach words one at a time. We believe your ear learns by listening to whole stories, at your level, with the text in front of you.",

  craftTitle: "How we make each story",
  craftCards: [
    {
      role: "write",
      title: "Written for your level",
      text: "Each story is written for one level, from A1 to C1: the words and the length of the sentences match that level.",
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
  ],
  statBooks: "books",
  statStories: "short stories",
  statHours: "hours of audio",
  statLevels: "levels",

  teamTitle: "Who we are",
  teamText:
    "We're a small team, and we're just getting started: Owloud came out on the App Store in August 2026. We keep adding stories and books, and we improve the app with what the people who use it tell us.",
  teamContact: "Have an idea, or found a mistake? Write to us at",
  teamFollow: "You'll also find us on",

  ctaTitle: "Hear your first story today",
  ctaText: "Download Owloud and start with a story at your level, for free.",
};

export const about: Record<Lang, typeof es> = { es, en };
