object Solution {
  def encodeRuns(values: List[Int]): List[(Int, Int)] = {
    @annotation.tailrec
    def loop(remaining: List[Int], active: Int, count: Int, runs: List[(Int, Int)]): List[(Int, Int)] =
      remaining match {
        case Nil => ((active, count) :: runs).reverse
        case next :: rest if next == active => loop(rest, active, count + 1, runs)
        case next :: rest => loop(rest, next, 1, (active, count) :: runs)
      }
    values match {
      case Nil => Nil
      case first :: rest => loop(rest, first, 1, Nil)
    }
  }
}
