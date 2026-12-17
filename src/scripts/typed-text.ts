const TYPE_DELAY = 100;
const ERASE_DELAY = 50;
const HOLD_AFTER_PHRASE = 1000;
const PAUSE_BEFORE_NEXT_PHRASE = 500;

/** Once started, types and erases its phrases one after the other. */
export class TypedText extends HTMLElement {
  private phrases: string[] = [];
  private index = 0;
  private timer?: number;

  connectedCallback() {
    this.phrases = JSON.parse(this.dataset.phrases ?? '[]');
  }

  disconnectedCallback() {
    clearTimeout(this.timer);
  }

  start() {
    if (this.phrases.length === 0) return;
    clearTimeout(this.timer);
    this.index = 0;
    this.textContent = '';
    this.dataset.typing = '';
    this.wait(TYPE_DELAY, this.type);
  }

  stop() {
    clearTimeout(this.timer);
    delete this.dataset.typing;
    this.textContent = this.dataset.fallback ?? '';
  }

  private wait(delay: number, next: () => void) {
    this.timer = window.setTimeout(next, delay);
  }

  private type = () => {
    const phrase = this.phrases[this.index];
    const text = phrase.slice(0, (this.textContent?.length ?? 0) + 1);
    this.textContent = text;
    if (text.length < phrase.length) this.wait(TYPE_DELAY, this.type);
    else this.wait(HOLD_AFTER_PHRASE, this.erase);
  };

  private erase = () => {
    const text = this.textContent?.slice(0, -1) ?? '';
    this.textContent = text;
    if (text.length > 0) {
      this.wait(ERASE_DELAY, this.erase);
      return;
    }
    this.index = (this.index + 1) % this.phrases.length;
    this.wait(PAUSE_BEFORE_NEXT_PHRASE, this.type);
  };
}

if (!customElements.get('typed-text')) customElements.define('typed-text', TypedText);
