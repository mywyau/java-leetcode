object Solution {
  def describe(tokens: List[String]): String = tokens match {
    case Nil => "No command"
    case List("open", name) if name.trim.nonEmpty => s"Open $name"
    case "tag" :: labels if labels.nonEmpty => "Tags " + labels.mkString(", ")
    case _ => "Invalid command"
  }
}
