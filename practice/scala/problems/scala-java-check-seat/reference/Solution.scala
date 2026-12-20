class Solution {
  def isAvailable(seats: Array[Array[Char]], row: Int, column: Int): Boolean = {
    seats.indices.contains(row) &&
      seats(row).indices.contains(column) &&
      seats(row)(column) == 'O'
  }
}
