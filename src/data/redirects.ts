/** Names a game had before, so that old links still work. */
const OLD_GAME_IDS: Record<string, string> = {
  'echoes-of-madness': 'the-forbidden-door',
  'echoes-of-maddness': 'the-forbidden-door',
  'whispers-of-insanity': 'the-forbidden-door',
};

export const REDIRECTS: Record<string, string> = Object.fromEntries(
  Object.entries(OLD_GAME_IDS).flatMap(([oldId, id]) => [
    [`/games/${oldId}`, `/games/${id}`],
    [`/games/${oldId}/presskit`, `/games/${id}/presskit`],
  ]),
);
