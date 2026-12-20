class Rectangle(width: Int, height: Int) {
  def this(side: Int) = this(side, side)

  def area(): Int = width * height
}
