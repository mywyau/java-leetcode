class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().isMatch("aab", "c*a*b"));
        expect(false, new Solution().isMatch("ab", "a"));
        expect(true, new Solution().isMatch("abc", ".*"));
    }
}
