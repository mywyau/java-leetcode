case class Sale(category: String, cents: Int)

object Solution {
  def totals(sales: List[Sale]): Map[String, Long] =
    sales.foldLeft(Map.empty[String, Long]) { (counts, sale) =>
      counts.updated(sale.category, counts.getOrElse(sale.category, 0L) + sale.cents)
    }
}
