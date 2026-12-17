import type { ImageMetadata } from 'astro';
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
    name: 'House Starter Pack',
    description: 'A collection of assets to start your game.',
    image: starterPack,
    author: 'Joaquín Villena',
    url: 'https://atalaya22.itch.io/starter-pack',
  },
  {
    name: 'USignals',
    description: 'A reactivity package for Unity.',
    image: usignals,
    author: 'Aleix Ferré',
    url: 'https://github.com/Yuuko-Games/USignals',
  },
];
