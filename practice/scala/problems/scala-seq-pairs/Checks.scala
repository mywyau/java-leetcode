object Checks {
  def main(args: Array[String]): Unit = {
    assert(Solution.adjacentPairs(List("a", "b", "c")) == Seq(("a", "b"), ("b", "c")))
    assert(Solution.adjacentPairs(Vector(5, 5, 7, 5)) == Seq((5, 5), (5, 7), (7, 5)))
    assert(Solution.adjacentPairs(List(1)).isEmpty)
    assert(Solution.adjacentPairs(Vector.empty[Int]).isEmpty)
    println("All local Scala checks passed.")
  }
}
