class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(6, new Solution().countSubstrings("aaa"));
        expect(3, new Solution().countSubstrings("abc"));
    }
}
