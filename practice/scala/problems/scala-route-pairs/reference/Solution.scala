object Solution {
  def routes(origins: List[String], destinations: List[String]): List[(String, String)] =
    for {
      origin <- origins
      destination <- destinations
      if origin != destination
    } yield (origin, destination)
}
