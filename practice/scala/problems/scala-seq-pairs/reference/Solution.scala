object Solution {
  def adjacentPairs[A](entries: Seq[A]): Seq[(A, A)] = entries.zip(entries.drop(1))
}
