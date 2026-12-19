object Checks {
  def main(args: Array[String]): Unit = {
    import java.util.concurrent.atomic.AtomicInteger
    import scala.concurrent.{Await, ExecutionContext, Future, Promise}
    import scala.concurrent.duration.*

    given ExecutionContext = ExecutionContext.global
    val calls = new AtomicInteger(0)
    val backup = Promise[String]()
    val fallback = () => { calls.incrementAndGet(); backup.future }

    assert(Await.result(Solution.displayName(Future.successful("Ari"), fallback), 3.seconds) == "Ari")
    val offline = new IllegalStateException("store offline")
    assert(Await.result(Solution.displayName(Future.failed(offline), fallback).failed, 3.seconds) eq offline)
    assert(calls.get() == 0, "Call the fallback only for a missing profile.")

    val fromBackup = Solution.displayName(Future.failed(MissingProfile("42")), fallback)
    backup.success("Guest")
    assert(Await.result(fromBackup, 3.seconds) == "Guest")
    assert(calls.get() == 1, "Call the fallback exactly once.")

    val backupFailure = new IllegalArgumentException("fallback unavailable")
    val failedBackup = Solution.displayName(Future.failed(MissingProfile("77")), () => Future.failed(backupFailure))
    assert(Await.result(failedBackup.failed, 3.seconds) eq backupFailure)
    println("All local Scala checks passed.")
  }
}
