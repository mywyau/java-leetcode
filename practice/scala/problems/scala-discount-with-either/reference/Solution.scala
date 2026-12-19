object Solution {
  def totalFor(subtotalCents: Int, discountCode: Option[String], discounts: Map[String, Int]): Either[String, Int] =
    for {
      subtotal <- Either.cond(subtotalCents >= 0, subtotalCents, "Invalid subtotal")
      discount <- discountCode match {
        case None => Right(0)
        case Some(code) => discounts.get(code).toRight("Unknown discount")
      }
    } yield math.max(0, subtotal - discount)
}
