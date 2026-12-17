import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const PLATFORMS = [
  'Itch.io',
  'Steam',
  'GOG',
  'Windows',
  'Web Browser',
  'Android',
  'iOS',
  'Nintendo Switch',
  'PlayStation 4',
  'PlayStation 5',
  'Xbox One',
  'Xbox Series X',
] as const;

const CONTROLS = ['Keyboard and Mouse', 'Mouse', 'Mobile', 'Any Controller'] as const;

const games = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/games' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().int(),
      name: z.string(),
      url: z.url(),
      genre: z.string(),
      releaseDate: z.coerce.date().optional(),
      pegi: z.string().optional(),
      platforms: z.array(z.enum(PLATFORMS)),
      controls: z.array(z.enum(CONTROLS)),
      /** One item per paragraph. Inline HTML is allowed. */
      description: z.array(z.string()).min(1),
      cover: image(),
      logo: image(),
      background: image(),
      screenshots: z.array(z.object({ image: image(), alt: z.string() })),
      screenshotsNote: z.string().optional(),
      trailer: z.string().optional(),
      trailerEmbed: z.url().optional(),
    }),
});

export const collections = { games };
