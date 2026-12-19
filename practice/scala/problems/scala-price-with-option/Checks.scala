object Checks {
  def main(args: Array[String]): Unit = {
    val products = Map("order-1" -> "pen", "order-2" -> "sample", "order-3" -> "not-priced")
    val prices = Map("pen" -> 250, "sample" -> 0)

    assert(Solution.priceFor("order-1", products, prices).contains(250), "Look up the price for the matching product.")
    assert(Solution.priceFor("order-2", products, prices).contains(0), "A product with a zero price is present.")
    assert(Solution.priceFor("order-3", products, prices).isEmpty, "A missing price returns None.")
    assert(Solution.priceFor("missing", products, prices).isEmpty, "A missing order returns None.")
    println("All local Scala checks passed.")
  }
}
