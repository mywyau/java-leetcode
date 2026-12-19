trait Label[A] {
  def render(value: A): String
}

object Solution {
  def renderAll[A](items: List[A])(using label: Label[A]): String =
    items.map(label.render).mkString(", ")
}
