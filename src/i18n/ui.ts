// ─── Site-wide copy: page meta, nav and footer ───────────────────────────────
// Spanish is the main language (served at /) because Owloud is made for
// Spanish speakers; English lives under /en/. The home page's own copy is in
// home.ts.

export type Lang = "es" | "en";

// Where each language's home page lives
export const homePath: Record<Lang, string> = { es: "/", en: "/en/" };
// And the library page
export const libraryPath: Record<Lang, string> = {
  es: "/biblioteca/",
  en: "/en/library/",
};
// And the about page
export const aboutPath: Record<Lang, string> = {
  es: "/nosotros/",
  en: "/en/about-us/",
};
// And the blog's front page
export const blogPath: Record<Lang, string> = { es: "/blog/", en: "/en/blog/" };

// The App Store page as search engines and AIs should cite it (the JSON-LD,
// llms.txt)
export const appStoreUrl =
  "https://apps.apple.com/us/app/owloud-learn-english/id6793253654";
// What the site's download buttons open: the same page with an App Store
// Connect campaign token (ct=web-landing), so App Analytics → Campaigns counts
// the downloads that came from owloud.app
export const appStoreButtonUrl =
  "https://apps.apple.com/app/apple-store/id6793253654?pt=129117256&ct=web-landing&mt=8";

// The App Store ids the Smart App Banner and the campaign links share: the
// app's, and the provider token (pt) App Store Connect gives campaign links
export const appStoreId = "6793253654";
export const appStoreProvider = "129117256";

// Owloud's social accounts, for the footer
export const socialLinks = [
  { name: "Instagram", handle: "@owloud_app", url: "https://www.instagram.com/owloud_app/" },
  { name: "TikTok", handle: "@owloud.learn.engli", url: "https://www.tiktok.com/@owloud.learn.engli" },
];

// Owloud as one organization in the structured data (JSON-LD) of the home,
// the blog and the about page. The same @id everywhere tells search engines
// and AIs it's one brand, and sameAs ties it to its official pages elsewhere
// (the App Store listing and the accounts above), so they read them all as
// Owloud's. Only official profiles go here, never a persona account. The
// Facebook page isn't in the footer, so it's listed on its own (its id link,
// which keeps working if the page is renamed).
const facebookPageUrl = "https://www.facebook.com/profile.php?id=61594295852738";
export const organization = {
  "@type": "Organization",
  "@id": "https://owloud.app/#organization",
  name: "Owloud",
  url: "https://owloud.app/",
  logo: "https://owloud.app/owloud-mascot.png",
  sameAs: [appStoreUrl, ...socialLinks.map((s) => s.url), facebookPageUrl],
};

// Each language written in itself, for the language menu
export const languageNames: Record<Lang, string> = {
  es: "Español",
  en: "English",
};

const es = {
  title: "Owloud — Aprende inglés con audiolibros",
  description:
    "Escucha audiolibros en inglés con el texto sincronizado estilo karaoke, toca cualquier palabra para ver su traducción y domina tu vocabulario con tarjetas inteligentes.",
  navHome: "Inicio",
  navFeatures: "Funciones",
  navAbout: "Nosotros",
  navBlog: "Blog",
  navLibrary: "Biblioteca",
  download: "Descargar",
  changeLanguage: "Cambiar idioma",
  privacy: "Política de privacidad",
  terms: "Términos del servicio",
  support: "Soporte",
  tagline: "Aprende inglés escuchando.",
  // Footer columns
  footerLearn: "Aprende",
  footerBlog: "Del blog",
  footerAllPosts: "Ver todo el blog",
  footerHelp: "Ayuda",
  footerFollow: "Síguenos en",
  navLevelTest: "Test de nivel",
  navFaq: "Preguntas frecuentes",
  // The home's level test section, as #nivel in links
  levelTestAnchor: "nivel",
};

// `typeof es` makes TypeScript flag a key missing from the English copy
const en: typeof es = {
  title: "Owloud — Learn English with audiobooks",
  description:
    "Listen to audiobooks with karaoke-style synced text, tap any word for its meaning, and master your vocabulary with smart flashcards.",
  navHome: "Home",
  navFeatures: "Features",
  navAbout: "About us",
  navBlog: "Blog",
  navLibrary: "Library",
  download: "Download",
  changeLanguage: "Change language",
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  support: "Support",
  tagline: "Learn English by listening.",
  footerLearn: "Learn",
  footerBlog: "From the blog",
  footerAllPosts: "See the whole blog",
  footerHelp: "Help",
  footerFollow: "Follow us on",
  navLevelTest: "Level test",
  navFaq: "FAQ",
  levelTestAnchor: "level",
};

export const ui: Record<Lang, typeof es> = { es, en };
