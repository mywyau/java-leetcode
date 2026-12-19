object Checks {
  def main(args: Array[String]): Unit = {
    assert(Solution.encodeRuns(List(3, 3, 1, 3)) == List((3, 2), (1, 1), (3, 1)))
    assert(Solution.encodeRuns(List(-8)) == List((-8, 1)))
    assert(Solution.encodeRuns(Nil).isEmpty)
    assert(Solution.encodeRuns(List.fill(120000)(7)) == List((7, 120000)))
    val distinct = Solution.encodeRuns(List.range(0, 60000))
    assert(distinct.size == 60000 && distinct.head == (0, 1) && distinct.last == (59999, 1))
    println("All local Scala checks passed.")
  }
}
