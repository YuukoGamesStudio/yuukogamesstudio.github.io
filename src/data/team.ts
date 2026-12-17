import type { ImageMetadata } from 'astro';
import aiko from '../assets/team/aiko.webp';
import aleix from '../assets/team/aleix.webp';
import joaquin from '../assets/team/joaquin.webp';
import yuumi from '../assets/team/yuumi.webp';

export interface Member {
  name: string;
  job: string;
  picture: ImageMetadata;
}

export const MEMBERS: Member[] = [
  { name: 'Aleix Ferré', job: 'Game Designer & Programmer', picture: aleix },
  { name: 'Joaquín Villena', job: '2D & 3D Artist', picture: joaquin },
];

export const PETS: Member[] = [
  { name: 'Aiko', job: 'She is so cute', picture: aiko },
  { name: 'Yuumi', job: 'She likes fish', picture: yuumi },
];
