import type { ImageMetadata } from 'astro';
import matteStudio from '../assets/packs/matte-studio/logo.webp';
import starterPack from '../assets/packs/starter-pack/logo.webp';
import usignals from '../assets/packs/usignals/logo.webp';

export interface Pack {
  name: string;
  description: string;
  image: ImageMetadata;
  author: string;
  url: string;
}

export const PACKS: Pack[] = [
  {
    name: 'Matte Studio',
    description: 'Live, animated 3D backgrounds for your video calls.',
    image: matteStudio,
    author: 'Aleix Ferré',
    url: 'https://aleixferre.itch.io/matte-studio',
  },
  {
    name: 'USignals',
    description: 'A reactivity package for Unity.',
    image: usignals,
    author: 'Aleix Ferré',
    url: 'https://github.com/Yuuko-Games/USignals',
  },
  {
    name: 'House Starter Pack',
    description: 'A collection of assets to start your game.',
    image: starterPack,
    author: 'Joaquín Villena',
    url: 'https://atalaya22.itch.io/starter-pack',
  },
];
