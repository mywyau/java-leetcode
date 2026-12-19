object Checks {
  def main(args: Array[String]): Unit = {
    val names = Map("hall" -> "Assembly Hall", "room" -> "Reading Room", "unlisted" -> "Studio")
    val seats = Map("hall" -> 5, "room" -> 0, "private" -> 2)
    assert(Solution.reserve("hall", names, seats).contains(Reservation("Assembly Hall", 5)))
    assert(Solution.reserve("room", names, seats).isEmpty)
    assert(Solution.reserve("unlisted", names, seats).isEmpty)
    assert(Solution.reserve("private", names, seats).isEmpty)
    assert(Solution.reserve("hall", names, Map("hall" -> -2)).isEmpty)
    println("All local Scala checks passed.")
  }
}
