import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const proyectos = defineCollection({
  loader: glob({ base: "./src/content/proyectos", pattern: "**/*.md" }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    // historia: tiene página propia. galeria: solo aparece en la portada.
    tipo: z.enum(["historia", "galeria"]),
    orden: z.number(),
    rol: z.string(),
    enlace: z.url().optional(),
    // true: la página se escribe a mano en src/pages/proyectos/<nombre>.astro
    paginaPropia: z.boolean().default(false),
  }),
});

export const collections = { proyectos };
