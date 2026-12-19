object Checks {
  def main(args: Array[String]): Unit = {
    assert(Solution.routes(List("A", "B"), List("B", "C", "A")) == List(("A", "B"), ("A", "C"), ("B", "C"), ("B", "A")))
    assert(Solution.routes(List("A", "A"), List("A", "B")) == List(("A", "B"), ("A", "B")))
    assert(Solution.routes(Nil, List("B")).isEmpty)
    assert(Solution.routes(List("A"), Nil).isEmpty)
    println("All local Scala checks passed.")
  }
}
