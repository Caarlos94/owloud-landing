// ─── /llms.txt: the site in a few lines, for AI assistants ───────────────────
// A plain-text map of what Owloud is and which pages say more (format:
// llmstxt.org). The catalog numbers and the article list come from the same
// data as the pages, so it stays current with every build.

import type { APIRoute } from "astro";
import { blogPosts, postPath } from "../data/blog";
import { catalogStats } from "../data/library";
import { appStats, pathLevels, pathTales } from "../data/path";
import {
  aboutPath,
  appStoreUrl,
  blogPath,
  homePath,
  libraryPath,
  type Lang,
} from "../i18n/ui";

export const GET: APIRoute = async ({ site }) => {
  const link = (path: string) => new URL(path, site).href;
  // The same figures the home page quotes: the library's, the path's and the
  // whole app's hours
  const { books, stories, freeAdaptations } = catalogStats;
  const levels = pathLevels.length;
  const tales = pathTales.count;
  const articles = async (lang: Lang) =>
    (await blogPosts(lang))
      .map(
        (post) =>
          `- [${post.data.title}](${link(postPath(post))}): ${post.data.description}`,
      )
      .join("\n");

  const text = `# Owloud

> Owloud es una app para iPhone que enseña inglés con historias: una ruta de aprendizaje con cuentos cortos, gramática y ejercicios, y una biblioteca de audiolibros. El texto se ilumina palabra por palabra mientras escuchas, tocas cualquier palabra para ver su traducción y repasas las que guardas con tarjetas de repetición espaciada.

- Idiomas: la app y las traducciones están en español, portugués, francés, italiano, japonés, coreano y chino tradicional.
- Niveles: del A1 al C1 del Marco Común Europeo (MCER).
- Ruta de aprendizaje: ${levels} niveles con ${tales} cuentos cortos, gramática y ejercicios.
- Biblioteca: ${books} libros (clásicos completos y adaptados) y ${stories} historias cortas.
- Audio: unas ${appStats.hours} horas narradas en total, entre la ruta y la biblioteca.
- Gratis: 2 capítulos de la ruta al día, el capítulo 1 de cada libro, ${freeAdaptations ? `${freeAdaptations} clásicos adaptados completos, ` : ""}6 historias cortas que cambian cada semana, tarjetas y hasta 50 palabras guardadas.
- Owloud Pro: todo sin límites; el plan anual incluye 3 días de prueba gratis.
- Descarga para iPhone: ${appStoreUrl} (Android todavía no).

## Páginas

- [Inicio](${link(homePath.es)}): qué es Owloud, cómo funciona y preguntas frecuentes.
- [Biblioteca](${link(libraryPath.es)}): todo el catálogo por nivel, con la duración y el resumen de cada título.
- [Nosotros](${link(aboutPath.es)}): quién hace Owloud, por qué y cómo se escribe, narra y revisa cada cuento, y cómo te acompaña la app cada día.
- [Soporte](${link("/support")}): cómo contactar al equipo.

## Blog

${await articles("es")}

## English

Owloud is an iPhone app that teaches English with stories: a learning path of ${tales} short tales in ${levels} levels, with grammar and exercises, plus a library of ${books} books and ${stories} short stories from A1 to C1: about ${appStats.hours} hours of narrated audio in all. Tap any word for its translation; the app and its translations come in Spanish, Portuguese, French, Italian, Japanese, Korean and Traditional Chinese. Free to start; Owloud Pro removes the limits.

- [Home](${link(homePath.en)}): what Owloud is, in English.
- [Library](${link(libraryPath.en)}): the full catalog by level, in English.
- [About us](${link(aboutPath.en)}): who makes Owloud, why, how each story is written, narrated and checked, and how the app keeps you practicing.
- [Blog](${link(blogPath.en)}): guides to learning English by listening.

${await articles("en")}
`;
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
