object Checks {
  def main(args: Array[String]): Unit = {
    import DeliveryState.*

    assert(Solution.nextStep(AwaitingDispatch) == "Pack order")
    assert(Solution.nextStep(InTransit("GB42")) == "Track GB42")
    assert(Solution.nextStep(InTransit("EU07")) == "Track EU07")
    assert(Solution.nextStep(Delivered) == "No action")
    assert(Solution.nextStep(Returned("damaged seal")) == "Review damaged seal")
    println("All local Scala checks passed.")
  }
}
