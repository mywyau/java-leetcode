object Solution {
  def normalizeTags(tags: List[String]): List[String] =
    tags.map(_.trim.toLowerCase(java.util.Locale.ROOT)).filter(_.nonEmpty)
}
