class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().numDistinct("aaa", "aa"));
        expect(0, new Solution().numDistinct("ab", "ba"));
    }
}
