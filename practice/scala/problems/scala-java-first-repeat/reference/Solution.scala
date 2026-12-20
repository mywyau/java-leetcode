import scala.collection.mutable

class Solution {
  def firstRepeat(words: Array[String]): String = {
    val seen = mutable.Set.empty[String]
    words.iterator.find(word => !seen.add(word)).getOrElse("")
  }
}
