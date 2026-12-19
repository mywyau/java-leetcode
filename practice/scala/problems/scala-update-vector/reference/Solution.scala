object Solution {
  def replaceSlot(slots: Vector[String], index: Int, label: String): Option[Vector[String]] =
    Option.when(slots.indices.contains(index))(slots.updated(index, label))
}
