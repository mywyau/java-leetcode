class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().lengthOfLongestSubstring("dvdf"));
        expect(2, new Solution().lengthOfLongestSubstring("abba"));
        expect(0, new Solution().lengthOfLongestSubstring(""));
    }
}
