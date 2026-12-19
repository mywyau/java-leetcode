final case class OptionT[E, A](value: Either[E, Option[A]]) {
  def map[B](transform: A => B): OptionT[E, B] = ???
  def flatMap[B](next: A => OptionT[E, B]): OptionT[E, B] = ???
}
