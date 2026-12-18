trait Discount {
  def amountOff(subtotalInCents: Int): Int
}

class NoDiscount extends Discount {
  def amountOff(subtotalInCents: Int): Int = 0
}

class TenPercentDiscount extends Discount {
  def amountOff(subtotalInCents: Int): Int = subtotalInCents / 10
}

class LoyaltyDiscount extends Discount {
  def amountOff(subtotalInCents: Int): Int = ???
}

class PriceCalculator {
  def total(subtotalInCents: Int, discount: Discount): Int = discount match {
    case _: NoDiscount => subtotalInCents
    case _: TenPercentDiscount => subtotalInCents - subtotalInCents / 10
    case _ => throw new IllegalArgumentException("Unknown discount")
  }
}
