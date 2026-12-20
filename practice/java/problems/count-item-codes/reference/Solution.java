import java.util.HashMap;
import java.util.Map;

class Solution {
    public Map<String, Integer> countCodes(String[] codes) {
        Map<String, Integer> counts = new HashMap<>();
        for (String code : codes) {
            counts.merge(code, 1, Integer::sum);
        }
        return counts;
    }
}
