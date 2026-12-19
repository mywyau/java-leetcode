object Checks {
  def main(args: Array[String]): Unit = {
    import scala.concurrent.{Await, ExecutionContext, Future}
    import scala.concurrent.duration.*

    given ExecutionContext = ExecutionContext.global
    val success = FutureEither[String, Int](Future.successful(Right(5)))
    val invalid = FutureEither[String, Int](Future.successful(Left("invalid request")))
    val failure = new IllegalStateException("offline")
    val offline = FutureEither[String, Int](Future.failed(failure))
    val combined = for {
      base <- success
      fee <- FutureEither[String, Int](Future.successful(Right(base - 2)))
    } yield s"total=${base + fee}"
    assert(Await.result(combined.value, 3.seconds) == Right("total=8"))

    val unexpected = (_: Int) => throw new AssertionError("Do not call a step for a Left or failed Future.")
    assert(Await.result(invalid.map[String](unexpected).value, 3.seconds) == Left("invalid request"))
    assert(Await.result(invalid.flatMap[String](unexpected).value, 3.seconds) == Left("invalid request"))
    assert(Await.result(offline.map[String](unexpected).value.failed, 3.seconds) eq failure)
    assert(Await.result(offline.flatMap[String](unexpected).value.failed, 3.seconds) eq failure)
    assert(Await.result(success.flatMap(_ => invalid).value, 3.seconds) == Left("invalid request"))
    println("All local Scala checks passed.")
  }
}
