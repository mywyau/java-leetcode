object Checks {
  def main(args: Array[String]): Unit = {
    assert(
      Solution.normalizeTags(List("  Scala ", "", " GO", " scala ")) == List("scala", "go", "scala"),
      "Trim and lowercase each tag, ignore blanks, and keep the original order and duplicates."
    )
    assert(
      Solution.normalizeTags(List(" UI ", "\t", "Go Core")) == List("ui", "go core"),
      "Remove surrounding whitespace and keep spaces inside a tag."
    )
    assert(Solution.normalizeTags(Nil) == Nil, "An empty list produces an empty list.")
    assert(Solution.normalizeTags(List("", "  ")) == Nil, "A list of blanks produces an empty list.")
    println("All local Scala checks passed.")
  }
}
