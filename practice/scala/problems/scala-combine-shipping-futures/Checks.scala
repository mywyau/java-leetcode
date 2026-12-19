object Checks {
  def main(args: Array[String]): Unit = {
    import java.util.concurrent.{CountDownLatch, TimeUnit}
    import java.util.concurrent.atomic.AtomicInteger
    import scala.concurrent.{Await, ExecutionContext, Future, Promise}
    import scala.concurrent.duration.*

    given ExecutionContext = ExecutionContext.global
    val subtotal = Promise[Int]()
    val shipping = Promise[Int]()
    val started = new CountDownLatch(2)
    val subtotalCalls = new AtomicInteger(0)
    val shippingCalls = new AtomicInteger(0)
    val result = Future {
      Solution.quoteCents(
        () => { subtotalCalls.incrementAndGet(); started.countDown(); subtotal.future },
        () => { shippingCalls.incrementAndGet(); started.countDown(); shipping.future }
      )
    }.flatten
    try {
      assert(started.await(3, TimeUnit.SECONDS), "Both lookups must start before either completes.")
    } finally {
      shipping.trySuccess(300)
      subtotal.trySuccess(1250)
    }
    assert(Await.result(result, 3.seconds) == 1550)
    assert(subtotalCalls.get() == 1 && shippingCalls.get() == 1, "Start each loader exactly once.")

    val failure = new IllegalStateException("lookup unavailable")
    val failedSubtotal = Solution.quoteCents(() => Future.failed(failure), () => Future.successful(300))
    val failedShipping = Solution.quoteCents(() => Future.successful(1250), () => Future.failed(failure))
    assert(Await.result(failedSubtotal.failed, 3.seconds) eq failure)
    assert(Await.result(failedShipping.failed, 3.seconds) eq failure)
    println("All local Scala checks passed.")
  }
}
