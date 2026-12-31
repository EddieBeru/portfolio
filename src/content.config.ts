import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Español: aquí viven todos los datos del proyecto.
const proyectos = defineCollection({
  loader: glob({ base: "./src/content/proyectos/es", pattern: "**/*.md" }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    // historia: mundo en la pila y página propia. galeria: va en "Los demás".
    tipo: z.enum(["historia", "galeria"]),
    orden: z.number(),
    rol: z.string(),
    enlace: z.url().optional(),
    // Fondo de su mundo y de sus picos. Acepta cualquier color de CSS.
    color: z.string().default("var(--purple)"),
    // true: la página se escribe a mano en
    // src/pages/[...idioma]/proyectos/<nombre>.astro
    paginaPropia: z.boolean().default(false),
  }),
});

// Otros idiomas: mismo nombre de archivo y solo los textos que cambian.
const traducciones = defineCollection({
  loader: glob({
    base: "./src/content/proyectos",
    pattern: ["**/*.md", "!es/**"],
  }),
  schema: z.object({
    titulo: z.string().optional(),
    resumen: z.string().optional(),
    rol: z.string().optional(),
  }),
});

export const collections = { proyectos, traducciones };
