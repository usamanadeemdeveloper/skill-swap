/** Keeps the order in which categories first appear. */
export function groupByCategory<T extends { categoryName: string }>(items: T[]): { category: string; items: T[] }[] {
  return Object.entries(Object.groupBy(items, ({ categoryName }) => categoryName)).map(([category, group = []]) => ({
    category,
    items: group,
  }));
}
