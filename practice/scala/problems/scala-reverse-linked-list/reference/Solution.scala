class Solution {
  def reverseList(head: ListNode): ListNode = {
    var previous: ListNode = null
    var current = head
    while (current != null) {
      val next = current.next
      current.next = previous
      previous = current
      current = next
    }
    previous
  }
}
