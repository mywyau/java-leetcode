export class Solution {
  uniquePaths(m: number, n: number): number {
    const paths = new Array<number>(n).fill(1);
    for (let row = 1; row < m; row++) {
      for (let column = 1; column < n; column++) {
        // Add the paths from the left to the paths from above.
        paths[column] += paths[column - 1];
      }
    }
    return paths[n - 1];
  }
}
