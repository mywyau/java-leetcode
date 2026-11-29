class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect("abba", new Solution().longestPalindrome("cabbad"));
        expect("racecar", new Solution().longestPalindrome("racecarx"));
    }
}
