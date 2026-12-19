object Checks {
  def main(args: Array[String]): Unit = {
    val pipeline = Solution.composeAll(List(n => n + 2, n => n * 3, n => n - 1))
    assert(pipeline(4) == 17)
    assert(pipeline(0) == 5)
    assert(Solution.composeAll(Nil)(-8) == -8)
    var calls = 0
    val deferred = Solution.composeAll(List(n => { calls += 1; n + 1 }))
    assert(calls == 0, "Steps should run only when the returned function is applied.")
    assert(deferred(9) == 10 && calls == 1)
    assert(deferred(1) == 2 && calls == 2)
    println("All local Scala checks passed.")
  }
}
