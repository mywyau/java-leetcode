export class Solution {
  average(readings: number[]): number {
    if (readings.length === 0) {
      return 0;
    }
    const total = readings.reduce((sum, reading) => sum + reading, 0);
    return total / readings.length;
  }
}
