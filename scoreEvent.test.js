import { describe, it, expect } from 'vitest';
import { buildScoreEventTemplate, scoreAlt } from './scoreEvent.js';

const base = {
  sessionId: 'blockstr-1720000000000-abc123',
  playerPubkey: '5111a0936c7d0fa7c2499fa876ed82c22f93e18578069a4fa261cb42bc2ddc63',
  score: 12345,
  difficulty: 'level-3',
  duration: 90,
  blocks: 2,
};

function tagsNamed(event, name) {
  return event.tags.filter(([tagName]) => tagName === name);
}

describe('buildScoreEventTemplate', () => {
  it('adds the NIP-31 alt tag describing the score', () => {
    const event = buildScoreEventTemplate(base);

    expect(tagsNamed(event, 'alt')).toEqual([['alt', 'Game score: 12345 in blockstr']]);
  });

  it('keeps the alt tag on a zero score and on a large score', () => {
    expect(tagsNamed(buildScoreEventTemplate({ ...base, score: 0 }), 'alt'))
      .toEqual([['alt', 'Game score: 0 in blockstr']]);
    expect(tagsNamed(buildScoreEventTemplate({ ...base, score: 250000 }), 'alt'))
      .toEqual([['alt', 'Game score: 250000 in blockstr']]);
  });

  it('builds a kind 30762 score event with the required identity tags', () => {
    const event = buildScoreEventTemplate(base);

    expect(event.kind).toBe(30762);
    expect(event.content).toBe('');
    expect(tagsNamed(event, 'd')).toEqual([['d', base.sessionId]]);
    expect(tagsNamed(event, 'p')).toEqual([['p', base.playerPubkey]]);
    expect(tagsNamed(event, 'game')).toEqual([['game', 'blockstr']]);
    expect(tagsNamed(event, 'i')).toEqual([['i', 'https://blockstr.io']]);
    expect(tagsNamed(event, 'k')).toEqual([['k', 'web']]);
    expect(tagsNamed(event, 'score')).toEqual([['score', '12345']]);
    expect(tagsNamed(event, 'state')).toEqual([['state', 'final']]);
  });

  it('emits exactly one alt tag', () => {
    expect(tagsNamed(buildScoreEventTemplate(base), 'alt')).toHaveLength(1);
  });

  it('formats the alt text with the score and the game name', () => {
    expect(scoreAlt(0)).toBe('Game score: 0 in blockstr');
    expect(scoreAlt(987654)).toBe('Game score: 987654 in blockstr');
  });
});
