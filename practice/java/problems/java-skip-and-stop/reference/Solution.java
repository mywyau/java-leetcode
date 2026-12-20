import java.util.ArrayList;
import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<String> arrivingNames(String[] events) {
        List<String> arrivals = new ArrayList<>();
        for (String event : events) {
            if (event.equals("close")) {
                break;
            }
            if (event.equals("serve")) {
                continue;
            }
            arrivals.add(event);
        }
        return arrivals;
    }
}
