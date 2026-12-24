// ─── Home page copy in both languages ────────────────────────────────────────
// Rendered by components/Home.astro, which src/pages/index.astro (Spanish)
// and src/pages/en/index.astro (English) share.

import { catalogLevels, catalogStats } from "../data/library";
import { appStats, pathLevels, pathTales } from "../data/path";
import type { Lang } from "./ui";

// The catalog figures quoted below come from the app's data, never typed here
const { books, stories, freeAdaptations } = catalogStats;
const firstLevel = catalogLevels[0];
const lastLevel = catalogLevels[catalogLevels.length - 1];
// The learning path: 8 levels, A1 to C1, and its tales (data/path.ts)
const pathCount = pathLevels.length;
const tales = pathTales.count;
const pathFirst = pathLevels[0].cefr;
const pathLast = pathLevels[pathCount - 1].cefr;

const es = {
  // ─── Hero ───
  // The accent goes on its own line in green; its last word gets the amber swoosh.
  // Spanish titles take a capital on the first word only (the English one is
  // in Title Case, as English display titles are)
  // The line over the title; the markup adds the name in green and the 👋
  heroWelcome: "Bienvenido a",
  heroTitle: "Aprende inglés",
  heroAccent: "escuchando historias",
  heroText:
    "Audiolibros a tu nivel, con texto que se ilumina mientras escuchas. Toca cualquier palabra para traducirla.",
  // Small line over the store name on the App Store button
  appStoreSmall: "Descárgalo en el",
  // Plain text next to it until the Play listing is live
  androidSoon: "Android: muy pronto",
  phoneAlt:
    "El reproductor de Owloud en un iPhone: en Alicia en el país de las maravillas, al tocar «sleepy» aparece «con sueño / soñoliento»",
  // The card floating beside the hero phone
  heroSync: "Texto sincronizado",
  // The App Store rating under the buttons (components/AppRating.astro)
  ratingCount: (count: number) =>
    `${count} valoraciones en el App Store de México`,
  ratingLabel: (average: string, count: number) =>
    `${average} de 5 estrellas, ${count} valoraciones en el App Store de México`,

  // ─── Catalog band under the hero ───
  // Each fact shows its `value` in bold, then its `label`. The levels are the
  // learning path's, the ones the path section below shows. The figures are the
  // whole app's: the library plus the path's tales.
  facts: [
    { value: appStats.books, label: "libros" },
    { value: appStats.stories, label: "historias" },
    { value: appStats.hours, label: "horas de audio" },
    { value: pathCount, label: `niveles, ${pathFirst}–${pathLast}` },
  ],

  // ─── Listening demo (components/ListenDemo.astro) ───
  demoTitle: "Escucha un capítulo aquí mismo",
  demoText:
    "El comienzo de Alice in Wonderland, tal como suena en la app. Dale play, sigue el texto y toca cualquier palabra para ver su traducción.",
  demoChapter: "Capítulo 1",
  demoPlay: "Escuchar",
  demoPause: "Pausar",
  demoTranslation: "Traducción",
  demoHint: "Toca cualquier palabra",
  demoEndTitle: "¿Adónde va el Conejo Blanco?",
  demoEndText: "Sigue escuchando el capítulo en la app, gratis.",
  demoEndCta: "Seguir en la app",
  demoReplay: "Escuchar de nuevo",
  // The word_entries table's part_of_speech values
  demoPos: {
    noun: "sustantivo",
    verb: "verbo",
    adjective: "adjetivo",
    adverb: "adverbio",
    preposition: "preposición",
    pronoun: "pronombre",
    conjunction: "conjunción",
    determiner: "determinante",
    article: "artículo",
    interjection: "interjección",
  } as Record<string, string>,

  // ─── Level shelf ───
  shelfTitle: "Clásicos para cada nivel",
  shelfText:
    "Libros adaptados y originales, del A2 al C1. Todos con audio y texto sincronizado.",
  // The name next to each pill's CEFR code
  shelfLevelNames: {
    A2: "Principiante",
    B1: "Intermedio",
    B2: "Intermedio alto",
    C1: "Avanzado",
  },
  shelfPrev: "Libros anteriores",
  shelfNext: "Más libros",
  shelfCta: "Empieza a leer gratis",
  shelfAll: "Ver toda la biblioteca",

  // ─── Learning path (components/LearningPath.astro) ───
  pathTitle: `Una ruta de ${pathCount} niveles, del ${pathFirst} al ${pathLast}`,
  pathText: `En total son ${tales} cuentos cortos. Cada nivel tiene los suyos, su gramática y su búho: escuchas un cuento, practicas sus palabras y, al terminar el nivel, pasas al siguiente.`,
  pathLevel: "Nivel",
  pathCta: "¿No sabes tu nivel? Haz el test",

  // ─── Level test (components/LevelTest.astro) ───
  testTitle: "¿Cuál es tu nivel de inglés?",
  testText:
    "Cinco preguntas, un minuto. Es una guía rápida, no un examen oficial: te dice en qué parte de la ruta empezar.",
  testProgress: (n: number, total: number) => `Pregunta ${n} de ${total}`,
  testPrompt: "Completa la frase",
  testCorrect: "¡Correcto!",
  testWrong: (answer: string) => `La respuesta es «${answer}».`,
  testNext: "Siguiente",
  testSeeResult: "Ver mi resultado",
  testScore: (n: number, total: number) => `${n} de ${total} correctas`,
  testResultTitle: (cefr: string) => `Tu nivel: ${cefr}`,
  testResultPick: (pick: string, level: number, name: string) =>
    `En la app, elige «${pick}» al empezar y entras en el nivel ${level} de la ruta: ${name}.`,
  testBookLabel: "Un libro para empezar",
  testBookMeta: (chapters: number, minutes: number) =>
    `${chapters} capítulos · ${minutes} min`,
  testCta: "Empieza en la app",
  testRetry: "Repetir el test",

  // ─── Feature showcase ───
  featuresTitle: "Todo lo que necesitas en una sola app",
  featuresHint: "Toca una función para verla en acción.",
  // `short` is the pill label on phones/tablets; `title` + `text` show from lg: up.
  // `icon` names one of the icons in components/Home.astro, and `shot` its
  // clip in assets/features (<shot>-es.mp4 / <shot>-en.mp4, recorded in the
  // simulator); `alt` describes what the clip shows
  featureTabs: [
    {
      icon: "route",
      shot: "path",
      short: "Ruta",
      title: "Una ruta de aprendizaje a tu nivel",
      text: `${pathCount} niveles, del ${pathFirst} al ${pathLast}. En cada lección escuchas un cuento corto y practicas sus palabras: armas frases, escribes y respondes preguntas.`,
      alt: "Inicio con el nivel 3, Explorador: la ruta baja por sus cuentos y vuelve arriba",
    },
    {
      icon: "headphones",
      shot: "karaoke",
      short: "Karaoke",
      title: "Audiolibros estilo karaoke",
      text: "El texto se ilumina palabra por palabra mientras escuchas: entrenas el oído y la vista al mismo tiempo.",
      alt: "El lector con el capítulo 1 de Peter Pan: el texto se ilumina palabra por palabra mientras suena el audio",
    },
    {
      icon: "pointer",
      shot: "word",
      short: "Toca una palabra",
      title: "Toca cualquier palabra",
      text: "Traducción a tu idioma, pronunciación y audio con un toque, sin salir de la historia. También puedes traducir la frase completa.",
      alt: "En Alicia en el país de las maravillas, al tocar «afternoon» aparece «tarde», y la palabra se guarda en el vocabulario",
    },
    {
      icon: "cards",
      shot: "cards",
      short: "Tarjetas",
      title: "Tarjetas inteligentes",
      text: "Las palabras que guardas vuelven con repetición espaciada, justo antes de que las olvides.",
      alt: "Una tarjeta de repaso de «gloomy»: al mostrar el significado aparece «sombrío» en el ejemplo",
    },
    {
      icon: "bookmark",
      shot: "vocab",
      short: "Vocabulario",
      title: "Tu vocabulario personal",
      text: "Guarda las palabras que te importan y mira cómo crece tu lista, historia tras historia.",
      alt: "El glosario de palabras guardadas, cada una con su traducción y un ejemplo",
    },
    {
      icon: "flame",
      shot: "streak",
      short: "Rachas",
      title: "Rachas que te mantienen constante",
      text: "Unos minutos al día y una racha que crece: aprender se vuelve un hábito.",
      alt: "Desde Inicio se abre la racha: 12 días seguidos y el calendario de diciembre marcado",
    },
  ],

  // ─── Why stories work ───
  whyTitle: "Por qué esta vez sí se te queda el inglés",
  whyText:
    "Las listas de palabras se olvidan; las historias no. Aprendes el inglés como se usa de verdad, dentro de algo que quieres seguir escuchando.",
  // `art` names the small piece of the app drawn on top of each card in
  // components/Home.astro
  whyCards: [
    {
      art: "listen",
      title: "Tu oído y tu vista, juntos",
      text: "Escuchas la historia mientras el texto se ilumina. Aprendes cómo se escribe cada palabra y cómo suena, al mismo tiempo.",
    },
    {
      art: "word",
      title: "Cada palabra con su escena",
      text: "No memorizas «castle» de una lista: lo encuentras en la historia, lo tocas y lo guardas. Recuerdas la escena donde apareció, y así se te queda.",
    },
    {
      art: "review",
      title: "Repasas solo lo que hace falta",
      text: "Cada palabra guardada vuelve justo cuando estás por olvidarla. Si la sabes, tarda más en regresar: mañana, en 3 días, en una semana…",
    },
    {
      art: "plot",
      title: "La trama te hace volver",
      text: "Quieres saber cómo sigue la historia, y eso te trae de vuelta cada día. Los capítulos son cortos: caben en tu camino al trabajo.",
    },
  ],
  // The review card's steps: the app's first intervals (REVIEW_INTERVALS_DAYS),
  // up to 21 days, where a word counts as mastered
  whyIntervals: ["1 día", "3 días", "1 sem.", "3 sem."],
  whyChapter: "Capítulo 3",
  whyContinued: "Continuará…",
  whyCta: "Prueba tu primera historia gratis",

  // ─── The app's languages ───
  langsTitle: "Owloud habla tu idioma",
  langsText:
    "La app y las traducciones de palabras y frases están en 7 idiomas. Eliges el tuyo al empezar.",

  // ─── FAQ ───
  faqTitle: "Preguntas frecuentes",
  faqIntro:
    "Lo que más nos preguntan sobre la app, los planes y cómo se aprende con historias.",
  faqMore: "¿Tienes otra pregunta?",
  faqContact: "Escríbenos",
  faqs: [
    {
      q: "¿Qué es Owloud?",
      a: `Owloud es una app para iPhone que te enseña inglés con historias. Sigues una ruta de aprendizaje con ${tales} cuentos cortos, gramática y ejercicios, y tienes una biblioteca de ${books} libros y ${stories} historias cortas: en total, ${appStats.hours} horas de audio del ${firstLevel} al ${lastLevel}. Mientras escuchas, el texto se ilumina palabra por palabra; tocas cualquier palabra para ver su traducción en tu idioma, y las que guardas vuelven como tarjetas de repaso.`,
    },
    {
      q: "¿Qué es la ruta de aprendizaje?",
      a: `Es el camino que sigues en Inicio: ${pathCount} niveles, del ${pathFirst} al ${pathLast}, con cuentos cortos y lecciones de gramática en orden. Cada capítulo de un cuento termina con preguntas de comprensión y ejercicios con sus palabras: unir parejas, armar frases y escribir palabras. Al terminar un nivel pasas al siguiente. Gratis avanzas 2 capítulos al día; con Owloud Pro no hay límite diario, vas en el orden que quieras y también practicas leyendo en voz alta.`,
    },
    {
      q: "¿Owloud es gratis?",
      a: `Sí, puedes empezar gratis. Cada día avanzas 2 capítulos en tu ruta de aprendizaje, y tienes el capítulo 1 de cada libro de la biblioteca, ${freeAdaptations ? `${freeAdaptations} clásicos adaptados completos, ` : ""}6 historias cortas que cambian cada semana, tarjetas y hasta 50 palabras guardadas. Owloud Pro quita los límites.`,
    },
    {
      q: "¿Qué incluye Owloud Pro?",
      a: "Todos los capítulos de todos los libros y todas las historias cortas, la ruta de aprendizaje sin límite diario, incluida la lectura en voz alta, palabras guardadas y traducciones de frases sin límite, y extras en las tarjetas: voz natural, audio lento, notas personales y el modo «Solo inglés». El plan anual incluye 3 días de prueba gratis que puedes cancelar en cualquier momento antes de que terminen.",
    },
    {
      q: "¿Qué nivel necesito?",
      a: `Ninguno en especial. Al empezar, Owloud te pregunta tu nivel y te pone en la parte de la ruta que te toca: desde el nivel 1 si estás empezando, o más adelante si ya sabes algo de inglés. La biblioteca tiene libros e historias del ${firstLevel} al ${lastLevel}, y puedes cambiar tu nivel cuando quieras en Ajustes.`,
    },
    {
      q: "¿Hay app para Android?",
      a: "Todavía no. Por ahora Owloud solo está disponible para iPhone, en el App Store. La versión para Android llegará muy pronto.",
    },
    {
      q: "¿Qué idiomas puedo aprender con Owloud?",
      a: "Owloud enseña inglés, del nivel principiante al avanzado. La app y las traducciones de palabras y frases están en 7 idiomas: español, portugués, francés, italiano, japonés, coreano y chino tradicional.",
    },
    {
      q: "¿En qué se diferencia Owloud de Duolingo?",
      a: "Duolingo enseña con ejercicios cortos y gamificados. Owloud gira en torno a historias reales: lees y escuchas libros clásicos, guardas las palabras que no conoces y esas mismas palabras vuelven como tarjetas de repetición espaciada. En lugar de traducir frases de práctica, construyes tu vocabulario con el inglés tal como se escribe de verdad, y terminas libros reales en el camino.",
    },
    {
      q: "¿Owloud es mejor que Anki?",
      a: "Resuelven problemas distintos. Anki es una app de tarjetas muy potente, pero tienes que crear o importar tus mazos y organizarlos tú. En Owloud las tarjetas se crean solas: cada palabra que guardas al leer llega con su traducción, su pronunciación, un ejemplo y el libro donde la encontraste, y la repetición espaciada la programa automáticamente. Si te gusta personalizar tus mazos, quédate con Anki; si prefieres leer historias y dejar que los repasos lleguen solos, Owloud es para ti.",
    },
    {
      q: "¿Owloud usa repetición espaciada?",
      a: "Sí, es el corazón del sistema de tarjetas. Cada palabra guardada se programa para volver justo antes de que la olvides: si aciertas, tarda más en volver; si fallas, regresa pronto. Solo repasas cada palabra cuando de verdad lo necesita, por eso bastan unos minutos al día.",
    },
    {
      q: "¿Cómo cancelo mi suscripción?",
      a: "Las suscripciones las gestiona Apple. Puedes cancelar cuando quieras: en la app, toca la insignia PRO arriba a la derecha en Inicio → Gestionar suscripción, o en Ajustes del iPhone → tu nombre → Suscripciones. Conservas Pro hasta que termine el periodo.",
    },
  ],
  // ─── Closing call to action ───
  // The store buttons under it reuse the hero's copy
  ctaTitle: "¿Con qué historia empiezas?",
  ctaText: "Escucha tu primera historia hoy, gratis.",
};

// `typeof es` makes TypeScript flag a key missing from the English copy
const en: typeof es = {
  heroWelcome: "Welcome to",
  heroTitle: "Learn English",
  heroAccent: "by Listening to Stories",
  heroText:
    "Audiobooks at your level, with text that lights up as you listen. Tap any word to translate it.",
  appStoreSmall: "Download on the",
  androidSoon: "Android: coming soon",
  phoneAlt:
    "Owloud's player on an iPhone: in Alice in Wonderland, tapping “sleepy” shows “con sueño / soñoliento”",
  heroSync: "Synced text",
  ratingCount: (count: number) => `${count} ratings on the App Store in Mexico`,
  ratingLabel: (average: string, count: number) =>
    `${average} out of 5 stars, ${count} ratings on the App Store in Mexico`,

  facts: [
    { value: appStats.books, label: "books" },
    { value: appStats.stories, label: "stories" },
    { value: appStats.hours, label: "hours of audio" },
    { value: pathCount, label: `levels, ${pathFirst}–${pathLast}` },
  ],

  demoTitle: "Listen to a chapter right here",
  demoText:
    "The opening of Alice in Wonderland, just as it sounds in the app. Press play, follow the text and tap any word to see its translation.",
  demoChapter: "Chapter 1",
  demoPlay: "Listen",
  demoPause: "Pause",
  demoTranslation: "Translation",
  demoHint: "Tap any word",
  demoEndTitle: "Where is the White Rabbit going?",
  demoEndText: "Keep listening to the chapter in the app, for free.",
  demoEndCta: "Continue in the app",
  demoReplay: "Listen again",
  demoPos: {
    noun: "noun",
    verb: "verb",
    adjective: "adjective",
    adverb: "adverb",
    preposition: "preposition",
    pronoun: "pronoun",
    conjunction: "conjunction",
    determiner: "determiner",
    article: "article",
    interjection: "interjection",
  },

  shelfTitle: "Classics for every level",
  shelfText:
    "Adapted and original books from A2 to C1, all with audio and synced text.",
  shelfLevelNames: {
    A2: "Beginner",
    B1: "Intermediate",
    B2: "Upper intermediate",
    C1: "Advanced",
  },
  shelfPrev: "Previous books",
  shelfNext: "More books",
  shelfCta: "Start reading for free",
  shelfAll: "Browse the full library",

  pathTitle: `A path of ${pathCount} levels, from ${pathFirst} to ${pathLast}`,
  pathText: `${tales} short tales in all. Each level has its own, plus its grammar and its owl: you listen to a tale, practice its words and, once you finish the level, move on to the next.`,
  pathLevel: "Level",
  pathCta: "Not sure of your level? Take the test",

  testTitle: "What's your English level?",
  testText:
    "Five questions, one minute. It's a quick guide, not an official exam: it tells you where on the path to start.",
  testProgress: (n: number, total: number) => `Question ${n} of ${total}`,
  testPrompt: "Complete the sentence",
  testCorrect: "Correct!",
  testWrong: (answer: string) => `The answer is “${answer}”.`,
  testNext: "Next",
  testSeeResult: "See my result",
  testScore: (n: number, total: number) => `${n} of ${total} correct`,
  testResultTitle: (cefr: string) => `Your level: ${cefr}`,
  testResultPick: (pick: string, level: number, name: string) =>
    `In the app, choose “${pick}” when you start and you begin at level ${level} of the path: ${name}.`,
  testBookLabel: "A book to start with",
  testBookMeta: (chapters: number, minutes: number) =>
    `${chapters} chapters · ${minutes} min`,
  testCta: "Start in the app",
  testRetry: "Take the test again",

  featuresTitle: "Everything you need in one app",
  featuresHint: "Tap a feature to see it in action.",
  featureTabs: [
    {
      icon: "route",
      shot: "path",
      short: "Path",
      title: "A learning path at your level",
      text: `${pathCount} levels, from ${pathFirst} to ${pathLast}. In each lesson you listen to a short tale and practice its words: you build sentences, write words and answer questions.`,
      alt: "Home at level 3, Explorer: the path scrolls through its tales and back up",
    },
    {
      icon: "headphones",
      shot: "karaoke",
      short: "Karaoke",
      title: "Karaoke-style audiobooks",
      text: "The text lights up word by word as you listen — train your ears and eyes at the same time.",
      alt: "The reader with chapter 1 of Peter Pan: the text lights up word by word as the audio plays",
    },
    {
      icon: "pointer",
      shot: "word",
      short: "Tap a word",
      title: "Tap any word",
      text: "Translation into your language, pronunciation and audio in one tap — without ever leaving the story. You can translate the whole sentence too.",
      alt: "In Alice in Wonderland, tapping “afternoon” shows “tarde”, and the word is saved to the vocabulary",
    },
    {
      icon: "cards",
      shot: "cards",
      short: "Flashcards",
      title: "Smart flashcards",
      text: "Saved words come back with spaced repetition, right before you'd forget them.",
      alt: "A review card for “gloomy”: showing the meaning fills in “sombrío” in the example",
    },
    {
      icon: "bookmark",
      shot: "vocab",
      short: "Vocabulary",
      title: "Your personal vocabulary",
      text: "Save the words that matter to you and watch your list grow, story by story.",
      alt: "The glossary of saved words, each with its translation and an example",
    },
    {
      icon: "flame",
      shot: "streak",
      short: "Streaks",
      title: "Streaks that keep you going",
      text: "A few minutes a day and a growing streak — learning becomes a habit that sticks.",
      alt: "The streak opens from Home: 12 days in a row and the December calendar marked",
    },
  ],

  whyTitle: "Why the English sticks this time",
  whyText:
    "Word lists fade; stories don't. You learn English the way it's really used, inside something you want to keep listening to.",
  whyCards: [
    {
      art: "listen",
      title: "Ears and eyes together",
      text: "You listen to the story while the text lights up, so you learn how each word is written and how it sounds at the same time.",
    },
    {
      art: "word",
      title: "Every word comes with a scene",
      text: "You don't memorize “castle” from a list: you find it in the story, tap it and save it. You remember the scene it came from, and that's what makes it stick.",
    },
    {
      art: "review",
      title: "Review only what you need",
      text: "Each saved word comes back right when you're about to forget it. Know it, and it waits longer: tomorrow, in 3 days, in a week…",
    },
    {
      art: "plot",
      title: "The plot brings you back",
      text: "You want to know what happens next, and that brings you back every day. Chapters are short enough for your commute.",
    },
  ],
  whyIntervals: ["1 day", "3 days", "1 wk", "3 wks"],
  whyChapter: "Chapter 3",
  whyContinued: "To be continued…",
  whyCta: "Try your first story free",

  langsTitle: "Owloud speaks your language",
  langsText:
    "The app and its word and sentence translations come in 7 languages. You pick yours when you start.",

  faqTitle: "Frequently asked questions",
  faqIntro:
    "What people ask us most about the app, the plans and learning with stories.",
  faqMore: "Have another question?",
  faqContact: "Write to us",
  faqs: [
    {
      q: "What is Owloud?",
      a: `Owloud is an iPhone app that teaches you English with stories. You follow a learning path of ${tales} short tales, grammar and exercises, and there's a library of ${books} books and ${stories} short stories: ${appStats.hours} hours of audio in all, from ${firstLevel} to ${lastLevel}. As you listen, the text lights up word by word; tap any word to see its translation in your language, and the words you save come back as review flashcards.`,
    },
    {
      q: "What is the learning path?",
      a: `It's the path you follow on Home: ${pathCount} levels, from ${pathFirst} to ${pathLast}, with short tales and grammar lessons in order. Each chapter of a tale ends with comprehension questions and exercises with its words: matching pairs, building sentences and writing words. When you finish a level, you move on to the next. On the free plan you move 2 chapters ahead each day; with Owloud Pro there's no daily limit, you go in any order and you also practice reading aloud.`,
    },
    {
      q: "Is Owloud free?",
      a: `Yes, you can start for free. Each day you move 2 chapters ahead on your learning path, and you get chapter 1 of every book in the library, ${freeAdaptations ? `${freeAdaptations} adapted classics from start to finish, ` : ""}6 short stories that change every week, flashcards, and up to 50 saved words. Owloud Pro removes the limits.`,
    },
    {
      q: "What do I get with Owloud Pro?",
      a: "Every chapter of every book and every short story, the learning path with no daily limit, reading aloud included, unlimited saved words and sentence translations, and flashcard extras: natural voice, slow audio, personal notes and the «English only» mode. The yearly plan comes with a 3-day free trial you can cancel anytime before it ends.",
    },
    {
      q: "What level do I need?",
      a: `None in particular. When you start, Owloud asks your level and places you on the part of the path that fits you: level 1 if you're just starting, or further along if you already know some English. The library has books and stories from ${firstLevel} to ${lastLevel}, and you can change your level anytime in Settings.`,
    },
    {
      q: "Is there an Android app?",
      a: "Not yet. For now Owloud is only available for iPhone, on the App Store. The Android version is coming soon.",
    },
    {
      q: "What languages can I learn with Owloud?",
      a: "Owloud teaches English, from beginner to advanced. The app and its word and sentence translations come in 7 languages: Spanish, Portuguese, French, Italian, Japanese, Korean and Traditional Chinese.",
    },
    {
      q: "How is Owloud different from Duolingo?",
      a: "Duolingo teaches with short, gamified exercises. Owloud is built around real stories: you read and listen to classic books, save the words you don't know, and those exact words come back as spaced-repetition flashcards. Instead of translating practice sentences, you build vocabulary from English as it's actually written — and finish real books along the way.",
    },
    {
      q: "Is Owloud better than Anki?",
      a: "They solve different problems. Anki is a powerful flashcard app, but you have to create or import your decks and manage them yourself. In Owloud the cards build themselves: every word you save while reading comes with its translation, pronunciation, an example and the book you found it in, then gets scheduled with spaced repetition automatically. If you love tinkering with decks, keep Anki — if you'd rather just read stories and let the reviews happen, Owloud is for you.",
    },
    {
      q: "Does Owloud use spaced repetition?",
      a: "Yes — it's the heart of the flashcard system. Every saved word is scheduled so it comes back right before you'd naturally forget it: answer correctly and the word waits longer next time, miss it and it comes back soon. You review each word only when it actually needs reviewing, which is how a few minutes a day is enough.",
    },
    {
      q: "How do I cancel my subscription?",
      a: "Subscriptions are handled by Apple. You can cancel anytime: in the app, tap the PRO badge at the top right of Home → Manage subscription, or go to your iPhone's Settings → your name → Subscriptions. You keep Pro until the period ends.",
    },
  ],
  ctaTitle: "Which story will you start with?",
  ctaText: "Listen to your first story today, for free.",
};

export const home: Record<Lang, typeof es> = { es, en };
