/** The trailer of a game plays over its cover while the card is hovered or focused. */
for (const card of document.querySelectorAll<HTMLElement>('[data-game-card]')) {
  const trailer = card.querySelector('video');
  if (!trailer) continue;

  const play = () => {
    trailer.play().catch(() => {
      // Leaving the card before the video loads cancels the play.
    });
  };
  const stop = () => {
    trailer.pause();
    delete trailer.dataset.playing;
  };

  trailer.addEventListener('playing', () => (trailer.dataset.playing = ''));
  card.addEventListener('mouseenter', play);
  card.addEventListener('focus', play);
  card.addEventListener('mouseleave', stop);
  card.addEventListener('blur', stop);
}
