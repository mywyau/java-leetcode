object Checks {
  def main(args: Array[String]): Unit = {
    import Solution.given
    given Label[Int] with {
      def render(value: Int): String = s"id=$value"
    }
    given Label[String] with {
      def render(value: String): String = s"[$value]"
    }
    assert(summon[Label[Option[Int]]].render(Some(0)) == "id=0")
    assert(summon[Label[Option[Int]]].render(None) == "(missing)")
    assert(summon[Label[Option[String]]].render(Some("pen")) == "[pen]")
    assert(summon[Label[Option[Option[Int]]]].render(Some(Some(7))) == "id=7")
    assert(summon[Label[Option[Option[Int]]]].render(Some(None)) == "(missing)")
    println("All local Scala checks passed.")
  }
}
