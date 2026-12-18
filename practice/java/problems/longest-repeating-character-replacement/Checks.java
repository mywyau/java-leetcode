class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(4, new Solution().characterReplacement("BAAAB", 1));
        expect(2, new Solution().characterReplacement("ABBA", 0));
    }
}
