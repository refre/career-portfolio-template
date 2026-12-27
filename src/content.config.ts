import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un article = un fichier .md dans src/content/blog/ (le nom du fichier devient l'adresse).
// Chaque article est écrit dans UNE langue (lang) ; il apparaît dans la liste du blog des deux versions du site.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      // Langue dans laquelle l'article est écrit : 'fr' ou 'en'
      lang: z.enum(['en', 'fr']),
      // Photo de couverture (déposée dans src/assets/blog/), optionnelle
      cover: image().optional(),
      coverAlt: z.string().default(''),
      description: z.string().optional(),
      // true = visible seulement en local (npm run dev), jamais publié
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
