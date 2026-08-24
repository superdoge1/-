import { describe, expect, it } from 'vitest';
import { calculateProgress, clearStoredProgress, createEmptyProgress, parseProgress, readStoredProgress, saveStoredProgress, scoreQuiz } from './progress';

describe('parseProgress', () => {
  it('returns an empty v1 state when persisted JSON is malformed', () => {
    expect(parseProgress('{broken')).toEqual(createEmptyProgress());
  });

  it('returns an empty v1 state for an unknown schema version', () => {
    expect(parseProgress(JSON.stringify({ version: 99 }))).toEqual(createEmptyProgress());
    expect(parseProgress(JSON.stringify({ version: 1, completedLessonIds: 'market', quizScores: {}, notes: {}, updatedAt: '' }))).toEqual(createEmptyProgress());
    expect(parseProgress(JSON.stringify({ version: 1, completedLessonIds: [], quizScores: { market: { score: 2, total: 1, answeredAt: false } }, notes: {}, updatedAt: '' }))).toEqual(createEmptyProgress());
    const blockedStorage = { getItem: () => { throw new DOMException('blocked', 'SecurityError'); }, setItem: () => { throw new DOMException('full', 'QuotaExceededError'); }, removeItem: () => { throw new DOMException('blocked', 'SecurityError'); } };
    expect(readStoredProgress(blockedStorage, 'progress', ['market'])).toEqual(createEmptyProgress());
    expect(saveStoredProgress(blockedStorage, 'progress', createEmptyProgress())).toBe(false);
    expect(clearStoredProgress(blockedStorage, 'progress')).toBe(false);
  });

  it('keeps only completed lessons that still exist', () => {
    const score = { score: 1, total: 1, answeredAt: '2026-08-22T00:00:00.000Z' };
    const raw = JSON.stringify({ version: 1, completedLessonIds: ['market', 'removed'], quizScores: { market: score, removed: score }, notes: { market: 'keep', removed: 'drop' }, updatedAt: '2026-08-22T00:00:00.000Z' });
    expect(parseProgress(raw, ['market', 'store'])).toMatchObject({ completedLessonIds: ['market'], quizScores: { market: score }, notes: { market: 'keep' } });
  });
});

describe('calculateProgress', () => {
  it('calculates completion against the current curriculum', () => {
    expect(calculateProgress(['market', 'removed'], ['market', 'margin', 'store'])).toEqual({ completed: 1, total: 3, percentage: 33 });
  });
});

describe('scoreQuiz', () => {
  it('requires the exact answer set for multi-select questions', () => {
    expect(scoreQuiz(['cost', 'tax'], ['tax', 'cost'])).toBe(true);
    expect(scoreQuiz(['cost'], ['cost', 'tax'])).toBe(false);
    expect(scoreQuiz(['cost', 'tax', 'guess'], ['cost', 'tax'])).toBe(false);
  });
});
