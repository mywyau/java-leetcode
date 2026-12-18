class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect("aba", new Solution().minWindow("xxabac", "aab"));
        expect("", new Solution().minWindow("a", "aa"));
    }
}
