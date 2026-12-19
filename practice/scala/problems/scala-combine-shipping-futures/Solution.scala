import scala.concurrent.{ExecutionContext, Future}

object Solution {
  def quoteCents(loadSubtotal: () => Future[Int], loadShipping: () => Future[Int])
      (using ExecutionContext): Future[Int] = ???
}
