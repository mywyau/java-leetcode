export class Solution {
  indexLabels(orderIds: number[], labels: string[]): Map<number, string> {
    const byId = new Map<number, string>();
    for (let index = 0; index < orderIds.length; index++) {
      byId.set(orderIds[index], labels[index]);
    }
    return byId;
  }
}
