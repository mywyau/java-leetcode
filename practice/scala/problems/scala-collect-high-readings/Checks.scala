object Checks {
  def main(args: Array[String]): Unit = {
    import SensorEvent.*
    val events = List(Measurement("a", 10), Status("b", true), Measurement("b", 9), Measurement("a", 11), Measurement("c", 10))
    assert(Solution.highReadings(events, 10) == List("a", "a", "c"))
    assert(Solution.highReadings(events, 12).isEmpty)
    assert(Solution.highReadings(Nil, 0).isEmpty)
    println("All local Scala checks passed.")
  }
}
