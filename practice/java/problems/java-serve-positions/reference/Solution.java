import java.util.ArrayList;
import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<Integer> servePositions(String[] events) {
        List<Integer> positions = new ArrayList<>();
        for (int index = 0; index < events.length; index++) {
            if (events[index].equals("serve")) {
                positions.add(index);
            }
        }
        return positions;
    }
}
