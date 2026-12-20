export class Solution {
  countPaths(rows: number, columns: number): number {
    if (rows === 1 || columns === 1) {
      return 1;
    }
    return this.countPaths(rows - 1, columns) + this.countPaths(rows, columns - 1);
  }
}
