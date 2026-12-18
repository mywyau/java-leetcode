class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().wordBreak("gogocat", list("go", "cat")));
        expect(false, new Solution().wordBreak("gocap", list("go", "cat")));
    }
}
