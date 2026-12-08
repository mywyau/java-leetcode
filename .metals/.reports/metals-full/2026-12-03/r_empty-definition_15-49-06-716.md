error id: file://<WORKSPACE>/leetcode-practice/support/list/ModelChecks.java:_empty_/ListNode#next#
file://<WORKSPACE>/leetcode-practice/support/list/ModelChecks.java
empty definition using pc, found symbol in pc: _empty_/ListNode#next#
empty definition using semanticdb
empty definition using fallback
non-local guesses:

offset: 401
uri: file://<WORKSPACE>/leetcode-practice/support/list/ModelChecks.java
text:
```scala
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
        return dummy.ne@@xt;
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

```


#### Short summary: 

empty definition using pc, found symbol in pc: _empty_/ListNode#next#