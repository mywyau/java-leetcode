import scala.jdk.CollectionConverters.*

class Solution {
  def subsets(nums: Array[Int]): java.util.List[java.util.List[java.lang.Integer]] = {
    val result = List.newBuilder[java.util.List[Integer]]

    def collect(start: Int, path: List[Integer]): Unit = {
      result += path.reverse.asJava
      for (index <- start until nums.length) {
        collect(index + 1, Int.box(nums(index)) :: path)
      }
    }

    collect(0, Nil)
    result.result().asJava
  }
}
