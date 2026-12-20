import scala.collection.mutable

class Solution {
  def canFinish(numCourses: Int, prerequisites: Array[Array[Int]]): Boolean = {
    val dependants = Array.fill(numCourses)(mutable.ArrayBuffer.empty[Int])
    val remaining = new Array[Int](numCourses)
    for (pair <- prerequisites) {
      val course = pair(0)
      val prerequisite = pair(1)
      dependants(prerequisite) += course
      remaining(course) += 1
    }

    val ready = mutable.Queue.from(remaining.indices.filter(remaining(_) == 0))
    var finished = 0
    while (ready.nonEmpty) {
      val prerequisite = ready.dequeue()
      finished += 1
      for (course <- dependants(prerequisite)) {
        remaining(course) -= 1
        if (remaining(course) == 0) ready.enqueue(course)
      }
    }
    finished == numCourses
  }
}
