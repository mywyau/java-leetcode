import { ListNode } from "./models";

export class Solution {
  readValues(head: ListNode | null): number[] {
    const values: number[] = [];
    for (let node = head; node !== null; node = node.next) {
      values.push(node.val);
    }
    return values;
  }
}
