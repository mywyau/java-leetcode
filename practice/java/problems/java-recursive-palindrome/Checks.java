class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(true, solution.isPalindrome(""));
        expect(true, solution.isPalindrome("x"));
        expect(true, solution.isPalindrome("abba"));
        expect(true, solution.isPalindrome("racecar"));
        expect(true, solution.isPalindrome("7x7"));
        expect(false, solution.isPalindrome("abca"));
        expect(false, solution.isPalindrome("Racecar"));
        expect(false, solution.isPalindrome("ab"));
    }
}
