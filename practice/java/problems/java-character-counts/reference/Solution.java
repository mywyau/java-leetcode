import java.util.HashMap;
import java.util.Map;

class Solution {
    public Map<Character, Integer> frequencies(String text) {
        Map<Character, Integer> counts = new HashMap<>();
        for (int index = 0; index < text.length(); index++) {
            char character = text.charAt(index);
            counts.merge(character, 1, Integer::sum);
        }
        return counts;
    }
}
