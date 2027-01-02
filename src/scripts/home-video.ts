/** The button pauses the background video. */
const video = document.querySelector<HTMLVideoElement>('[data-home-video]');
const button = document.querySelector<HTMLButtonElement>('[data-home-video-toggle]');

if (video && button) {
  const update = () => {
    button.toggleAttribute('data-paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Play the video' : 'Pause the video');
  };

  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  button.addEventListener('click', () => {
    if (video.paused) void video.play();
    else video.pause();
  });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
  update();
}
