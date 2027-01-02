import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

export const IMAGE_QUALITY = 75;
export const IMAGE_WIDTHS = [320, 480, 640, 960, 1280, 1920];

/** Space each kind of image takes on the page, for the browser to choose a file. */
export const IMAGE_SIZES = {
  cover: '(max-width: 768px) 100vw, 40vw',
  coverFeatured: '(max-width: 768px) 100vw, 80vw',
  logo: '(max-width: 1000px) 50vw, 500px',
  gallery: '33vw',
  portrait: '(max-width: 1000px) 50vw, 25vw',
  pack: '300px',
  press: '(max-width: 600px) 100vw, 360px',
};

export type ImageVariant = keyof typeof IMAGE_SIZES;

const BACKGROUND_WIDTH = 1920;

export async function backgroundImage(image: ImageMetadata): Promise<string> {
  const { src } = await getImage({
    src: image,
    width: Math.min(image.width, BACKGROUND_WIDTH),
    quality: IMAGE_QUALITY,
  });
  return `url('${src}')`;
}
