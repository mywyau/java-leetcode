final case class OptionT[E, A](value: Either[E, Option[A]]) {
  def map[B](transform: A => B): OptionT[E, B] = OptionT(value.map(_.map(transform)))
  def flatMap[B](next: A => OptionT[E, B]): OptionT[E, B] =
    OptionT(value.flatMap {
      case Some(value) => next(value).value
      case None => Right(None)
    })
}
