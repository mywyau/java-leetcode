class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(4, new Solution().ladderLength("cat", "dog", list("cot", "cog", "dog")));
        expect(0, new Solution().ladderLength("cat", "dog", list("cot", "cog")));
    }
}
