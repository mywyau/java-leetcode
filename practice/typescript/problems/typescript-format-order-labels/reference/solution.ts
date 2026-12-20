export function createLabels(orderIds: number[]): string[] {
  return orderIds.map(id => "Label for " + id);
}
