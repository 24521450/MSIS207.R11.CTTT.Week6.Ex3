import { describe, expect, it } from 'vitest';
import { filterTracks, trackSchema, tracks } from '../src/roadmap.js';
import { sources } from '../src/sources.js';

describe('career roadmap', () => {
  it('covers six distinct tracks', () => {
    expect(tracks).toHaveLength(6);
    expect(new Set(tracks.map(track => track.id)).size).toBe(6);
  });

  it('combines category and case-insensitive text', () => {
    expect(filterTracks('Engineering', ' TYPESCRIPT ').map(track => track.id)).toEqual(['types']);
    expect(filterTracks('Delivery', 'typescript')).toEqual([]);
  });

  it('rejects an unknown category', () => {
    expect(trackSchema.safeParse({ ...tracks[0], category: 'Unknown' }).success).toBe(false);
  });

  it('has traceable evidence links', () => {
    expect(sources).toHaveLength(4);
    expect(sources.every(source => new URL(source.url).protocol === 'https:')).toBe(true);
  });
});
