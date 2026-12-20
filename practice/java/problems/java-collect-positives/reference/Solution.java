import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<Integer> positives(int[] values) {
        List<Integer> positives = new ArrayList<>();
        for (int value : values) {
            if (value > 0) {
                positives.add(value);
            }
        }
        return positives;
    }
}
