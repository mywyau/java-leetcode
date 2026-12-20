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
  def amountOff(subtotalInCents: Int): Int = math.min(200, subtotalInCents)
}

class PriceCalculator {
  def total(subtotalInCents: Int, discount: Discount): Int =
    subtotalInCents - discount.amountOff(subtotalInCents)
}
