object Checks {
  def main(args: Array[String]): Unit = {
    assert(Solution.commonPermissions(Set("read", "write", "share"), Set("read", "share", "delete")) == Set("read", "share"))
    assert(Solution.commonPermissions(Set("Read"), Set("read")).isEmpty)
    assert(Solution.commonPermissions(Set.empty, Set("read")).isEmpty)
    assert(Solution.commonPermissions(Set("read"), Set.empty).isEmpty)
    println("All local Scala checks passed.")
  }
}
