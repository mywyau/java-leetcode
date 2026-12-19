object Checks {
  def main(args: Array[String]): Unit = {
    assert(Solution.firstAtLeast(List(3, -4, 8, 1), 6L).contains(2))
    assert(Solution.firstAtLeast(List(-1, 1), 0L).contains(1))
    assert(Solution.firstAtLeast(List(2, 4, -3), 6L).contains(1))
    assert(Solution.firstAtLeast(List(1, 1), 3L).isEmpty)
    assert(Solution.firstAtLeast(Nil, -1L).isEmpty)
    assert(Solution.firstAtLeast(List(Int.MaxValue, Int.MaxValue), 4000000000L).contains(1))
    assert(Solution.firstAtLeast(List.fill(120000)(1), 120000L).contains(119999))
    println("All local Scala checks passed.")
  }
}
