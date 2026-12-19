case class BasketItem(sku: String, quantity: Int)
case class Basket(items: List[BasketItem], coupon: Option[String])

object Solution {
  def changeQuantity(basket: Basket, sku: String, quantity: Int): Basket =
    basket.copy(items = basket.items.flatMap { item =>
      if item.sku != sku then Some(item)
      else if quantity == 0 then None
      else Some(item.copy(quantity = quantity))
    })
}
