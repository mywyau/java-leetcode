object Checks {
  def main(args: Array[String]): Unit = {
    val slots = Vector("A", "B", "C")
    assert(Solution.replaceSlot(slots, 1, "X").contains(Vector("A", "X", "C")))
    assert(Solution.replaceSlot(slots, 0, "Z").contains(Vector("Z", "B", "C")))
    assert(Solution.replaceSlot(slots, 2, "Z").contains(Vector("A", "B", "Z")))
    assert(Solution.replaceSlot(slots, -1, "X").isEmpty)
    assert(Solution.replaceSlot(slots, 3, "X").isEmpty)
    assert(Solution.replaceSlot(Vector.empty, 0, "X").isEmpty)
    assert(slots == Vector("A", "B", "C"))
    println("All local Scala checks passed.")
  }
}
