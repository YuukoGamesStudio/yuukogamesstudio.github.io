import { describe, expect, it } from 'vitest';
import { describeFile, formatSize } from './press';

describe('press files', () => {
  it('shows the weight in the unit that reads best', () => {
    expect(formatSize(182_400)).toBe('182 KB');
    expect(formatSize(13_971_863)).toBe('14.0 MB');
  });

  it('describes a file with its size in pixels, format and weight', () => {
    expect(describeFile('fia-logo.png', 1793, 1052, 182_400)).toBe('1793 × 1052 · PNG · 182 KB');
  });
});
