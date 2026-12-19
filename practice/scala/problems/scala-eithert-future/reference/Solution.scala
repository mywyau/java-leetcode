import scala.concurrent.{ExecutionContext, Future}

final case class FutureEither[E, A](value: Future[Either[E, A]]) {
  def map[B](transform: A => B)(using ExecutionContext): FutureEither[E, B] =
    FutureEither(value.map(_.map(transform)))
  def flatMap[B](next: A => FutureEither[E, B])(using ExecutionContext): FutureEither[E, B] =
    FutureEither(value.flatMap {
      case Right(value) => next(value).value
      case Left(error) => Future.successful(Left(error))
    })
}
