object Checks {
  def main(args: Array[String]): Unit = {
    val initial = Map("pen" -> 2, "clip" -> 1)
    assert(Solution.applyChanges(initial, List(("pad", 3), ("pen", -2), ("pad", 1))) == Map("pad" -> 4, "clip" -> 1))
    assert(Solution.applyChanges(initial, List(("pen", -2), ("pen", 5))) == Map("pen" -> 5, "clip" -> 1))
    assert(Solution.applyChanges(initial, Nil) == initial)
    assert(Solution.applyChanges(Map.empty, List(("pad", 0))).isEmpty)
    println("All local Scala checks passed.")
  }
}
