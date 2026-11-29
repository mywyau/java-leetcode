class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().longestCommonSubsequence("axbyc", "abc"));
        expect(0, new Solution().longestCommonSubsequence("aa", "bb"));
    }
}
