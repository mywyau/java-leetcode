object Checks {
  def main(args: Array[String]): Unit = {
    val primary: PartialFunction[String, String] = { case "ship" => "Send"; case "silent" => "" }
    val fallback: PartialFunction[String, String] = { case "ship" => "Queue"; case "return" => "Inspect"; case "silent" => "Log" }
    assert(Solution.actions(List("return", "unknown", "ship", "silent", "ship"), primary, fallback) == List("Inspect", "Send", "", "Send"))
    assert(Solution.actions(List("unknown"), primary, fallback).isEmpty)
    assert(Solution.actions(Nil, primary, fallback).isEmpty)
    println("All local Scala checks passed.")
  }
}
