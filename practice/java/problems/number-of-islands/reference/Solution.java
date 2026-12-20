import java.util.ArrayDeque;

class Solution {
    private record Cell(int row, int column) {}

    public int numIslands(char[][] grid) {
        boolean[][] visited = new boolean[grid.length][];
        for (int row = 0; row < grid.length; row++) {
            visited[row] = new boolean[grid[row].length];
        }

        ArrayDeque<Cell> stack = new ArrayDeque<>();
        int islands = 0;
        for (int row = 0; row < grid.length; row++) {
            for (int column = 0; column < grid[row].length; column++) {
                if (grid[row][column] == '1' && !visited[row][column]) {
                    islands++;
                    visit(grid, visited, stack, row, column);
                    while (!stack.isEmpty()) {
                        Cell cell = stack.pop();
                        visit(grid, visited, stack, cell.row() - 1, cell.column());
                        visit(grid, visited, stack, cell.row() + 1, cell.column());
                        visit(grid, visited, stack, cell.row(), cell.column() - 1);
                        visit(grid, visited, stack, cell.row(), cell.column() + 1);
                    }
                }
            }
        }
        return islands;
    }

    private void visit(char[][] grid, boolean[][] visited, ArrayDeque<Cell> stack, int row, int column) {
        if (row >= 0 && row < grid.length && column >= 0 && column < grid[row].length
                && grid[row][column] == '1' && !visited[row][column]) {
            visited[row][column] = true;
            stack.push(new Cell(row, column));
        }
    }
}
