class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().exist(chars("ab", "dc"), "abcd"));
        expect(false, new Solution().exist(chars("ab", "dc"), "aba"));
    }
}
