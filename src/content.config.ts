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

const pressImage = z.object({ name: z.string(), file: z.string(), alt: z.string() });

/** Files for the press to download. The images are in `src/assets/games/<id>/press/`; the videos, in `public/assets/videos/`. */
const press = z.object({
  /** `preview` is one of the images. */
  videos: z
    .array(pressImage.extend({ width: z.number().int(), height: z.number().int(), preview: z.string() }))
    .optional(),
  art: z.array(pressImage).optional(),
  screenshots: z.array(pressImage).optional(),
});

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
      price: z.string().optional(),
      duration: z.string().optional(),
      languages: z.array(z.string()).optional(),
      press: press.optional(),
    }),
});

export const collections = { games };
