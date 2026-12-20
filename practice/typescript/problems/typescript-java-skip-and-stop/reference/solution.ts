export class Solution {
  arrivingNames(events: string[]): string[] {
    const arrivals: string[] = [];
    for (const event of events) {
      if (event === "close") {
        break;
      }
      if (event === "serve") {
        continue;
      }
      arrivals.push(event);
    }
    return arrivals;
  }
}
