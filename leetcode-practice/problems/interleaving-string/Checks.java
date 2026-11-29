class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().isInterleave("ab", "cd", "acbd"));
        expect(false, new Solution().isInterleave("ab", "cd", "adbc"));
        expect(true, new Solution().isInterleave("", "", ""));
    }
}
