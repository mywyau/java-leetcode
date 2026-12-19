trait Label[A] {
  def render(value: A): String
}

object Solution {
  given optionLabel[A](using inner: Label[A]): Label[Option[A]] with {
    def render(value: Option[A]): String = value.fold("(missing)")(inner.render)
  }
}
