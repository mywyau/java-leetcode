import java.util.ArrayList;
import java.util.List;
import java.util.PriorityQueue;

class Solution {
    public List<Integer> smallest(int[] values, int k) {
        PriorityQueue<Integer> queue = new PriorityQueue<>();
        for (int value : values) {
            queue.add(value);
        }

        List<Integer> result = new ArrayList<>();
        while (result.size() < k && !queue.isEmpty()) {
            result.add(queue.remove());
        }
        return result;
    }
}
