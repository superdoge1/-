export interface LessonNode {
  id: string;
  order: number;
  prerequisites: string[];
}

export function validateLessonGraph(lessons: LessonNode[], expectedCount?: number): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const orders = new Set<number>();
  for (const lesson of lessons) {
    if (ids.has(lesson.id)) errors.push(`Duplicate lesson id: ${lesson.id}`);
    if (orders.has(lesson.order)) errors.push(`Duplicate lesson order: ${lesson.order}`);
    ids.add(lesson.id);
    orders.add(lesson.order);
  }
  if (expectedCount !== undefined && lessons.length !== expectedCount) errors.push(`Expected ${expectedCount} lessons, received ${lessons.length}`);
  if (lessons.length > 0 && (orders.size !== lessons.length || !Array.from({ length: lessons.length }, (_, index) => index + 1).every((order) => orders.has(order)))) {
    errors.push(`Lesson orders must be continuous from 1 to ${lessons.length}`);
  }
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  for (const lesson of lessons) {
    for (const prerequisite of lesson.prerequisites) {
      if (!ids.has(prerequisite)) errors.push(`Lesson ${lesson.id} references missing prerequisite: ${prerequisite}`);
      else if ((byId.get(prerequisite)?.order ?? 0) >= lesson.order) errors.push(`Lesson ${lesson.id} prerequisite ${prerequisite} must have an earlier order`);
    }
  }
  const graph = new Map(lessons.map((lesson) => [lesson.id, lesson.prerequisites]));
  const visited = new Set<string>();
  const active = new Set<string>();
  const visit = (id: string, path: string[]): string[] | null => {
    if (active.has(id)) return [...path.slice(path.indexOf(id)), id];
    if (visited.has(id)) return null;
    active.add(id);
    for (const dependency of graph.get(id) ?? []) {
      if (!graph.has(dependency)) continue;
      const cycle = visit(dependency, [...path, id]);
      if (cycle) return cycle;
    }
    active.delete(id);
    visited.add(id);
    return null;
  };
  for (const lesson of lessons) {
    const cycle = visit(lesson.id, []);
    if (cycle) {
      errors.push(`Lesson dependency cycle: ${cycle.join(' -> ')}`);
      break;
    }
  }
  return errors;
}
