class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int[][] best = new int[text1.length() + 1][text2.length() + 1];
        for (int left = 1; left <= text1.length(); left++) {
            for (int right = 1; right <= text2.length(); right++) {
                if (text1.charAt(left - 1) == text2.charAt(right - 1)) {
                    best[left][right] = 1 + best[left - 1][right - 1];
                } else {
                    best[left][right] = Math.max(best[left - 1][right], best[left][right - 1]);
                }
            }
        }
        return best[text1.length()][text2.length()];
    }
}
