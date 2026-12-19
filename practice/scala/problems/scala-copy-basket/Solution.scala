case class BasketItem(sku: String, quantity: Int)
case class Basket(items: List[BasketItem], coupon: Option[String])

object Solution {
  def changeQuantity(basket: Basket, sku: String, quantity: Int): Basket = ???
}
