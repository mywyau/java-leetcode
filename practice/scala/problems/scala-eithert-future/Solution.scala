import scala.concurrent.{ExecutionContext, Future}

final case class FutureEither[E, A](value: Future[Either[E, A]]) {
  def map[B](transform: A => B)(using ExecutionContext): FutureEither[E, B] = ???
  def flatMap[B](next: A => FutureEither[E, B])(using ExecutionContext): FutureEither[E, B] = ???
}
