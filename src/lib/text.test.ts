import { describe, expect, it } from 'vitest';
import { summarize } from './text';

describe('summarize', () => {
  it('joins the paragraphs and removes the HTML', () => {
    expect(summarize(['<b>Turn</b>, peek.', 'One<br>two'])).toBe('Turn, peek. One two');
  });

  it('cuts long text at a whole word', () => {
    expect(summarize(['one two, three four'], 12)).toBe('one two…');
  });

  it('keeps text that fits exactly', () => {
    expect(summarize(['one two'], 7)).toBe('one two');
  });
});
