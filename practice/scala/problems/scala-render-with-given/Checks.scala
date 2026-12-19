object Checks {
  def main(args: Array[String]): Unit = {
    case class Customer(id: Int, name: String)
    given Label[Int] with {
      def render(value: Int): String = s"#$value"
    }
    given Label[Customer] with {
      def render(value: Customer): String = s"${value.name} (${value.id})"
    }
    assert(Solution.renderAll(List(7, -1, 7)) == "#7, #-1, #7")
    assert(Solution.renderAll(List(Customer(42, "Ari"), Customer(9, "Sam"))) == "Ari (42), Sam (9)")
    assert(Solution.renderAll(List.empty[Int]) == "")
    println("All local Scala checks passed.")
  }
}
