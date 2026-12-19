object Checks {
  def main(args: Array[String]): Unit = {
    val discounts = Map("SAVE200" -> 200, "COVER" -> 900, "ZERO" -> 0)

    assert(Solution.totalFor(650, None, discounts) == Right(650), "With no code, keep the subtotal.")
    assert(Solution.totalFor(650, Some("SAVE200"), discounts) == Right(450), "Subtract a known discount.")
    assert(Solution.totalFor(650, Some("COVER"), discounts) == Right(0), "The total must stay at or above zero.")
    assert(Solution.totalFor(0, Some("ZERO"), discounts) == Right(0), "Zero prices and discounts are valid.")
    assert(Solution.totalFor(650, Some("save200"), discounts) == Left("Unknown discount"), "Codes are case-sensitive.")
    assert(Solution.totalFor(-1, Some("missing"), discounts) == Left("Invalid subtotal"), "Validate the subtotal before looking up a code.")
    println("All local Scala checks passed.")
  }
}
