object Checks {
  def main(args: Array[String]): Unit = {
    assert(Solution.totals(List(Sale("books", 180), Sale("pens", 45), Sale("books", -40))) == Map("books" -> 140L, "pens" -> 45L))
    assert(Solution.totals(List(Sale("pens", 3), Sale("pens", -3))) == Map("pens" -> 0L))
    assert(Solution.totals(List(Sale("books", Int.MaxValue), Sale("books", Int.MaxValue))) == Map("books" -> 4294967294L))
    assert(Solution.totals(Nil).isEmpty)
    println("All local Scala checks passed.")
  }
}
