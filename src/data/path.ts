// ─── The app's learning path, as the website shows it ────────────────────────
// Typed by hand from the app's repo, so update it when the path changes there:
// - the levels: LEVELS in data/learningPath.ts (names and CEFR, counted from 1)
// - each level's owl: assets/images/mascot/levels/owl-level-N.png, copied to
//   src/assets/levels/ (owl-level-0 is level 1)
// - where the onboarding's level question places you: the four answers in
//   lib/i18n/locales (onboarding.level.*.label) and the level each one opens

import type { Lang } from "../i18n/ui";
import { catalogStats } from "./library";

export const pathLevels: { cefr: string; name: Record<Lang, string> }[] = [
  { cefr: "A1", name: { es: "Polluelo", en: "Owlet" } },
  { cefr: "A1+", name: { es: "Aprendiz", en: "Apprentice" } },
  { cefr: "A2", name: { es: "Explorador", en: "Explorer" } },
  { cefr: "A2+", name: { es: "Viajero", en: "Traveler" } },
  { cefr: "B1", name: { es: "Lector", en: "Reader" } },
  { cefr: "B1+", name: { es: "Cuentista", en: "Storyteller" } },
  { cefr: "B2", name: { es: "Narrador", en: "Narrator" } },
  { cefr: "C1", name: { es: "Sabio", en: "Sage" } },
];

// The onboarding's answers to "what's your level?", with the path level
// (counted from 1) each one starts you on
export const placements = {
  beginner: { level: 1, label: { es: "Principiante", en: "Beginner" } },
  intermediate: { level: 3, label: { es: "Intermedio", en: "Intermediate" } },
  upper: { level: 5, label: { es: "Intermedio alto", en: "Upper intermediate" } },
  advanced: { level: 7, label: { es: "Avanzado", en: "Advanced" } },
} as const;
export type Placement = keyof typeof placements;

// The path's tales, counted in the app's database, without the eight
// one-minute level intros (books whose id ends in -intro). Count them again
// when tales are added:
//   select count(distinct b.id), sum(c.duration_seconds)
//   from path_chapters pc join chapters c on c.id = pc.chapter_id
//   join books b on b.id = c.book_id where b.id not like '%-intro';
export const pathTales = { count: 92, seconds: 342_205 };

/** The whole app in numbers: the library plus the path's tales. The home and
 * About quote these; the library page keeps its own, catalogStats. */
export const appStats = {
  books: catalogStats.books,
  stories: catalogStats.stories + pathTales.count,
  hours: Math.round((catalogStats.seconds + pathTales.seconds) / 3600),
};
