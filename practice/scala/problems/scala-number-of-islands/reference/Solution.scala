import scala.collection.mutable

class Solution {
  def numIslands(grid: Array[Array[Char]]): Int = {
    val visited = grid.map(row => new Array[Boolean](row.length))
    val stack = mutable.ArrayDeque.empty[(Int, Int)]

    def visit(row: Int, column: Int): Unit = {
      if (grid.indices.contains(row) && grid(row).indices.contains(column) &&
          grid(row)(column) == '1' && !visited(row)(column)) {
        visited(row)(column) = true
        stack.append((row, column))
      }
    }

    var islands = 0
    for (row <- grid.indices; column <- grid(row).indices) {
      if (grid(row)(column) == '1' && !visited(row)(column)) {
        islands += 1
        visit(row, column)
        while (stack.nonEmpty) {
          val (r, c) = stack.removeLast()
          visit(r - 1, c)
          visit(r + 1, c)
          visit(r, c - 1)
          visit(r, c + 1)
        }
      }
    }
    islands
  }
}
