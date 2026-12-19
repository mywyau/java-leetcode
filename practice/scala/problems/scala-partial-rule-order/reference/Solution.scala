object Solution {
  def actions(events: List[String], primary: PartialFunction[String, String], fallback: PartialFunction[String, String]): List[String] =
    events.collect(primary.orElse(fallback))
}
