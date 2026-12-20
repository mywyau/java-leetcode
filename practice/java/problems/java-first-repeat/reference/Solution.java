import java.util.HashSet;

class Solution {
    public String firstRepeat(String[] words) {
        HashSet<String> seen = new HashSet<>();
        for (String word : words) {
            if (!seen.add(word)) {
                return word;
            }
        }
        return "";
    }
}
