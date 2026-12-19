object Checks {
  def main(args: Array[String]): Unit = {
    val pen = BasketItem("pen", 2)
    val pad = BasketItem("pad", 1)
    val basket = Basket(List(pen, pad), Some("WELCOME"))
    assert(Solution.changeQuantity(basket, "pen", 5) == Basket(List(BasketItem("pen", 5), pad), Some("WELCOME")))
    assert(Solution.changeQuantity(basket, "pad", 0) == Basket(List(pen), Some("WELCOME")))
    assert(Solution.changeQuantity(basket, "missing", 9) == basket)
    assert(basket.items == List(pen, pad), "The original basket must retain its quantities.")
    println("All local Scala checks passed.")
  }
}
