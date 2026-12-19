object Checks {
  def main(args: Array[String]): Unit = {
    val present = OptionT[String, Int](Right(Some(0)))
    val missing = OptionT[String, Int](Right(None))
    val failed = OptionT[String, Int](Left("offline"))
    assert(present.map(n => s"value=$n").value == Right(Some("value=0")))
    assert(present.flatMap(n => OptionT[String, Int](Right(Some(n + 3)))).value == Right(Some(3)))
    assert(present.flatMap(_ => OptionT[String, String](Right(None))).value == Right(None))
    assert(present.flatMap(_ => OptionT[String, String](Left("next step failed"))).value == Left("next step failed"))
    val unexpected = (_: Int) => throw new AssertionError("Do not call a step for an absent or failed value.")
    assert(missing.map[String](unexpected).value == Right(None))
    assert(failed.map[String](unexpected).value == Left("offline"))
    assert(missing.flatMap[String](unexpected).value == Right(None))
    assert(failed.flatMap[String](unexpected).value == Left("offline"))
    println("All local Scala checks passed.")
  }
}
