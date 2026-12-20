export class Solution {
  servePositions(events: string[]): number[] {
    const positions: number[] = [];
    for (let index = 0; index < events.length; index++) {
      if (events[index] === "serve") {
        positions.push(index);
      }
    }
    return positions;
  }
}
