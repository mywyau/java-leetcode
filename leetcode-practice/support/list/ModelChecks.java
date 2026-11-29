import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

class ModelChecks extends PracticeChecks {
    static ListNode chain(int... values) {
        ListNode dummy = new ListNode();
        ListNode tail = dummy;
        for (int value : values) {
            tail.next = new ListNode(value);
            tail = tail.next;
        }
        return dummy.next;
    }

    static int[] values(ListNode head) {
        List<Integer> values = new ArrayList<>();
        Set<ListNode> visited = new HashSet<>();
        for (ListNode node = head; node != null; node = node.next) {
            if (!visited.add(node)) {
                throw new AssertionError("The result contains a cycle");
            }
            values.add(node.val);
        }
        return values.stream().mapToInt(Integer::intValue).toArray();
    }
}
