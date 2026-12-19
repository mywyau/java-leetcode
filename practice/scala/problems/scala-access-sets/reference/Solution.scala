object Solution {
  def commonPermissions(requested: Set[String], granted: Set[String]): Set[String] = requested.intersect(granted)
}
