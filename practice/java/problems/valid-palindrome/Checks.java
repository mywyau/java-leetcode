class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().isPalindrome("A,b!a"));
        expect(false, new Solution().isPalindrome("1a"));
    }
}
