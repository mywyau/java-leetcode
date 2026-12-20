export class Solution {
  sumAlternateSeats(points: number[]): number {
    let total = 0;
    for (let index = 0; index < points.length; index += 2) {
      total += points[index];
    }
    return total;
  }
}
