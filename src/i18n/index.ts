import { getCollection } from "astro:content";
import { es, type Textos } from "./es";
import { en } from "./en";

// Para agregar un idioma: su archivo de textos, esta lista y astro.config.mjs.
const textos = { es, en };

export type Idioma = keyof typeof textos;
export const idiomaPrincipal: Idioma = "es";
export const idiomas = Object.keys(textos) as Idioma[];

/** Idioma de la página actual: getIdioma(Astro.currentLocale) */
export function getIdioma(actual: string | undefined): Idioma {
  return idiomas.find((idioma) => idioma === actual) ?? idiomaPrincipal;
}

/** const t = getTextos(idioma);  t["hero.letrero"] */
export function getTextos(idioma: Idioma): Textos {
  return { ...es, ...textos[idioma] };
}

/** ruta("en", "/proyectos/ubot") -> "/en/proyectos/ubot" */
export function ruta(idioma: Idioma, camino = "/") {
  return idioma === idiomaPrincipal ? camino : `/${idioma}${camino}`;
}

/** La misma página en otro idioma. */
export function rutaEnOtroIdioma(idioma: Idioma, pathname: string) {
  const [, primero, ...resto] = pathname.split("/");
  const tienePrefijo = idiomas.some((i) => i === primero);
  return ruta(idioma, tienePrefijo ? `/${resto.join("/")}` : pathname);
}

/** Para getStaticPaths: genera la página una vez por idioma. */
export function rutasPorIdioma() {
  return idiomas.map((idioma) => ({
    params: { idioma: idioma === idiomaPrincipal ? undefined : idioma },
  }));
}

/** Proyectos ordenados, con su traducción encima del español. */
export async function getProyectos(idioma: Idioma) {
  const proyectos = await getCollection("proyectos");
  const traducciones = await getCollection("traducciones");

  return proyectos
    .map((original) => {
      const traduccion = traducciones.find(
        ({ id }) => id === `${idioma}/${original.id}`,
      );
      return {
        id: original.id,
        data: { ...original.data, ...traduccion?.data },
        // Lo que se le pasa a render() para obtener el texto largo.
        contenido: traduccion ?? original,
      };
    })
    .sort((a, b) => a.data.orden - b.data.orden);
}
