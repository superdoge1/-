import { describe, expect, it } from 'vitest';
import { validateLessonGraph } from './content-graph';

const lesson = (id: string, prerequisites: string[] = []) => ({ id, prerequisites });

describe('validateLessonGraph', () => {
  it('accepts an ordered acyclic curriculum', () => {
    expect(validateLessonGraph([lesson('market'), lesson('store', ['market'])])).toEqual([]);
  });

  it('reports duplicate ids and missing prerequisites', () => {
    expect(validateLessonGraph([lesson('market'), lesson('market'), lesson('store', ['margin'])])).toEqual([
      'Duplicate lesson id: market',
      'Lesson store references missing prerequisite: margin',
    ]);
  });

  it('reports dependency cycles', () => {
    expect(validateLessonGraph([lesson('market', ['store']), lesson('store', ['market'])])).toEqual([
      'Lesson dependency cycle: market -> store -> market',
    ]);
  });
});
