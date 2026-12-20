class Counter(start: Int) {
  private var total = start

  def add(change: Int): Unit = {
    total += change
  }

  def value(): Int = total
}
