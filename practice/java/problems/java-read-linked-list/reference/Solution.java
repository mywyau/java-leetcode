import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<Integer> readValues(ListNode head) {
        List<Integer> values = new ArrayList<>();
        for (ListNode node = head; node != null; node = node.next) {
            values.add(node.val);
        }
        return values;
    }
}
