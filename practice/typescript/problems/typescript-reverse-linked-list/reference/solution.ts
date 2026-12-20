import { ListNode } from "./models";

export class Solution {
  reverseList(head: ListNode | null): ListNode | null {
    let previous: ListNode | null = null;
    let current = head;
    while (current !== null) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }
    return previous;
  }
}
