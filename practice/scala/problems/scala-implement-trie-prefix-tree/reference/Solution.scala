import scala.collection.mutable

class Trie {
  private class Node {
    val children = mutable.Map.empty[Char, Node]
    var isWord = false
  }

  private val root = new Node

  def insert(word: String): Unit = {
    var node = root
    for (character <- word) {
      node = node.children.getOrElseUpdate(character, new Node)
    }
    node.isWord = true
  }

  def search(word: String): Boolean = find(word).exists(_.isWord)

  def startsWith(prefix: String): Boolean = find(prefix).isDefined

  private def find(prefix: String): Option[Node] = {
    var node = root
    val letters = prefix.iterator
    while (letters.hasNext) {
      node.children.get(letters.next()) match {
        case Some(child) => node = child
        case None => return None
      }
    }
    Some(node)
  }
}
