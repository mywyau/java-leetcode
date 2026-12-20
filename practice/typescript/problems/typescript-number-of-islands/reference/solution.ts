export class Solution {
  numIslands(grid: string[][]): number {
    const visited = grid.map(row => new Array<boolean>(row.length).fill(false));
    const stack: [number, number][] = [];

    function visit(row: number, column: number): void {
      if (grid[row]?.[column] === "1" && !visited[row][column]) {
        visited[row][column] = true;
        stack.push([row, column]);
      }
    }

    let islands = 0;
    for (let row = 0; row < grid.length; row++) {
      for (let column = 0; column < grid[row].length; column++) {
        if (grid[row][column] === "1" && !visited[row][column]) {
          islands++;
          visit(row, column);
          for (let cell = stack.pop(); cell !== undefined; cell = stack.pop()) {
            const [r, c] = cell;
            visit(r - 1, c);
            visit(r + 1, c);
            visit(r, c - 1);
            visit(r, c + 1);
          }
        }
      }
    }
    return islands;
  }
}
