object Solution {
  def applyChanges(inventory: Map[String, Int], changes: List[(String, Int)]): Map[String, Int] =
    changes.foldLeft(inventory) { case (counts, (sku, delta)) =>
      val next = counts.getOrElse(sku, 0) + delta
      if next == 0 then counts.removed(sku) else counts.updated(sku, next)
    }
}
