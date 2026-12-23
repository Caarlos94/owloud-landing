// ─── The App Store rating, read at build time ────────────────────────────────
// From Apple's public lookup, never typed by hand (PRODUCT.md), so a deploy
// always shows the current one. The Mexican storefront is where the ratings
// are. Shown only while it's high and has enough ratings to mean something;
// below that, or if Apple doesn't answer, the pages leave the line out and
// the build goes on.

const LOOKUP = "https://itunes.apple.com/lookup?id=6793253654&country=mx";
const MIN_AVERAGE = 4.5;
const MIN_COUNT = 10;

export interface AppRating {
  average: number; // 0–5
  count: number;
}

const load = async (): Promise<AppRating | undefined> => {
  try {
    const res = await fetch(LOOKUP, { signal: AbortSignal.timeout(8000) });
    const app = (await res.json()).results?.[0];
    const average = Number(app?.averageUserRating);
    const count = Number(app?.userRatingCount);
    if (average >= MIN_AVERAGE && count >= MIN_COUNT) return { average, count };
  } catch (error) {
    console.warn("App Store rating not loaded:", error);
  }
  return undefined;
};

// One request per build, however many pages show it
let pending: Promise<AppRating | undefined> | undefined;
export const appRating = () => (pending ??= load());
