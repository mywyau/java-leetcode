export class Solution {
  countServes(events: string[]): number {
    let count = 0;
    for (const event of events) {
      if (event === "serve") {
        count++;
      }
    }
    return count;
  }
}
