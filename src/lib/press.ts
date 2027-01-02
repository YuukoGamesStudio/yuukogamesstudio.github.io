import type { ImageMetadata } from 'astro';
import { statSync } from 'node:fs';
import type { Game } from './games';

const MEGABYTE = 1_000_000;
const KILOBYTE = 1_000;

type Press = NonNullable<Game['data']['press']>;

export interface PressFile {
  name: string;
  /** What is served and the name it is saved with. */
  href: string;
  fileName: string;
  preview: ImageMetadata;
  alt: string;
  /** Size in pixels, format and weight: "1920 × 1080 · PNG · 2.5 MB". */
  details: string;
}

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/games/*/press/*.{jpg,png}', { eager: true });

export function formatSize(bytes: number): string {
  return bytes >= MEGABYTE ? `${(bytes / MEGABYTE).toFixed(1)} MB` : `${Math.round(bytes / KILOBYTE)} KB`;
}

export function describeFile(fileName: string, width: number, height: number, bytes: number): string {
  const format = fileName.slice(fileName.lastIndexOf('.') + 1).toUpperCase();
  return [`${width} × ${height}`, format, formatSize(bytes)].join(' · ');
}

function getImage(id: string, fileName: string): { path: string; image: ImageMetadata } {
  const path = `/src/assets/games/${id}/press/${fileName}`;
  const image = images[path]?.default;
  if (!image) throw new Error(`The press kit of "${id}" needs ${path}`);
  return { path, image };
}

/** Served as they are, without resizing. Only the previews are optimized. */
export function getPressImages(id: string, files: Press['art'] = []): PressFile[] {
  return files.map(({ name, file, alt }) => {
    const { path, image } = getImage(id, file);
    const details = describeFile(file, image.width, image.height, statSync(`.${path}`).size);
    return { name, href: image.src, fileName: file, preview: image, alt, details };
  });
}

export function getPressVideos(id: string, files: Press['videos'] = []): PressFile[] {
  return files.map(({ name, file, width, height, preview, alt }) => {
    const href = `/assets/videos/${file}`;
    const details = describeFile(file, width, height, statSync(`./public${href}`).size);
    return { name, href, fileName: file, preview: getImage(id, preview).image, alt, details };
  });
}
