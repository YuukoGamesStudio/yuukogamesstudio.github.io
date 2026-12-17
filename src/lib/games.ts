import { getCollection, type CollectionEntry } from 'astro:content';

export type Game = CollectionEntry<'games'>;

export async function getGames(): Promise<Game[]> {
  const games = await getCollection('games');
  return games.sort((a, b) => a.data.order - b.data.order);
}

export async function getGamePaths() {
  const games = await getGames();
  return games.map((game) => ({ params: { id: game.id }, props: { game } }));
}
