import scala.concurrent.{ExecutionContext, Future}

object Solution {
  def quoteCents(loadSubtotal: () => Future[Int], loadShipping: () => Future[Int])
      (using ExecutionContext): Future[Int] = {
    val subtotal = loadSubtotal()
    val shipping = loadShipping()
    subtotal.zip(shipping).map { case (a, b) => a + b }
  }
}
