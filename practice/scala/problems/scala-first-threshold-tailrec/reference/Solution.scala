object Solution {
  def firstAtLeast(deltas: List[Int], threshold: Long): Option[Int] = {
    @annotation.tailrec
    def loop(remaining: List[Int], index: Int, total: Long): Option[Int] = remaining match {
      case Nil => None
      case delta :: rest =>
        val next = total + delta
        if next >= threshold then Some(index)
        else loop(rest, index + 1, next)
    }
    loop(deltas, 0, 0)
  }
}
