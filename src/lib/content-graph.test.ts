import { describe, expect, it } from 'vitest';
import { validateLessonGraph } from './content-graph';

const lesson = (id: string, order: number, prerequisites: string[] = []) => ({ id, order, prerequisites });

describe('validateLessonGraph', () => {
  it('accepts an ordered acyclic curriculum', () => {
    expect(validateLessonGraph([lesson('market', 1), lesson('store', 2, ['market'])], 2)).toEqual([]);
  });

  it('reports duplicate ids and missing prerequisites', () => {
    expect(validateLessonGraph([lesson('market', 1), lesson('market', 1), lesson('store', 3, ['margin'])])).toEqual([
      'Duplicate lesson id: market',
      'Duplicate lesson order: 1',
      'Lesson orders must be continuous from 1 to 3',
      'Lesson store references missing prerequisite: margin',
    ]);
  });

  it('reports dependency cycles', () => {
    expect(validateLessonGraph([lesson('market', 1, ['store']), lesson('store', 2, ['market'])])).toEqual([
      'Lesson market prerequisite store must have an earlier order',
      'Lesson dependency cycle: market -> store -> market',
    ]);
    expect(validateLessonGraph([lesson('market', 1)], 2)).toContain('Expected 2 lessons, received 1');
  });
});
