import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<String> serve(String[] events) {
        ArrayDeque<String> waiting = new ArrayDeque<>();
        List<String> served = new ArrayList<>();
        for (String event : events) {
            if (event.equals("serve")) {
                String next = waiting.pollFirst();
                if (next != null) {
                    served.add(next);
                }
            } else {
                waiting.addLast(event);
            }
        }
        return served;
    }
}
