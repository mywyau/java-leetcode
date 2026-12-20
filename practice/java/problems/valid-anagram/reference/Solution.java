class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) {
            return false;
        }
        int[] balance = new int[26];
        for (int index = 0; index < s.length(); index++) {
            balance[s.charAt(index) - 'a']++;
            balance[t.charAt(index) - 'a']--;
        }
        for (int count : balance) {
            if (count != 0) {
                return false;
            }
        }
        return true;
    }
}
