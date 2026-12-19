object Checks {
  def main(args: Array[String]): Unit = {
    assert(Solution.describe(Nil) == "No command")
    assert(Solution.describe(List("open", "notes")) == "Open notes")
    assert(Solution.describe(List("open", "  ")) == "Invalid command")
    assert(Solution.describe(List("open", "notes", "extra")) == "Invalid command")
    assert(Solution.describe(List("tag", "scala", "fp", "fp")) == "Tags scala, fp, fp")
    assert(Solution.describe(List("tag")) == "Invalid command")
    assert(Solution.describe(List("close", "notes")) == "Invalid command")
    println("All local Scala checks passed.")
  }
}
