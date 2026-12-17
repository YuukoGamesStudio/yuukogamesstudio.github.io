import PhotoSwipeLightbox from 'photoswipe/lightbox';

class PhotoGallery extends HTMLElement {
  private lightbox: PhotoSwipeLightbox | null = null;

  connectedCallback() {
    this.lightbox = new PhotoSwipeLightbox({
      gallery: this,
      children: '[data-gallery-item]',
      loop: true,
      pswpModule: () => import('photoswipe'),
    });
    this.lightbox.init();
  }

  disconnectedCallback() {
    this.lightbox?.destroy();
    this.lightbox = null;
  }
}

if (!customElements.get('photo-gallery')) customElements.define('photo-gallery', PhotoGallery);
