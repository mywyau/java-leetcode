export class Solution {
  rowTotals(rows: number[][]): number[] {
    return rows.map(row => row.reduce((total, value) => total + value, 0));
  }
}
