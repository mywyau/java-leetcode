object Solution {
  def priceFor(
      orderId: String,
      productsByOrder: Map[String, String],
      pricesByProduct: Map[String, Int]
  ): Option[Int] =
    for {
      product <- productsByOrder.get(orderId)
      price <- pricesByProduct.get(product)
    } yield price
}
