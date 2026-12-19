object Solution {
  def composeAll(steps: List[Int => Int]): Int => Int =
    steps.foldRight(identity[Int] _)((step, remaining) => step.andThen(remaining))
}
