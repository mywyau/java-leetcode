class LibraryBook {
  private var available = true

  def isAvailable(): Boolean = available

  def borrow(): Boolean = {
    if (!available) {
      return false
    }
    available = false
    true
  }

  def giveBack(): Unit = {
    available = true
  }
}
