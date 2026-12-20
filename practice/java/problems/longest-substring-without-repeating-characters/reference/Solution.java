import java.util.HashMap;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        HashMap<Character, Integer> lastSeen = new HashMap<>();
        int left = 0;
        int longest = 0;
        for (int right = 0; right < s.length(); right++) {
            Integer previous = lastSeen.put(s.charAt(right), right);
            if (previous != null) {
                left = Math.max(left, previous + 1);
            }
            longest = Math.max(longest, right - left + 1);
        }
        return longest;
    }
}
