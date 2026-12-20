class Solution {
    public boolean isPalindrome(String text) {
        return matches(text, 0, text.length() - 1);
    }

    private boolean matches(String text, int left, int right) {
        if (left >= right) {
            return true;
        }
        return text.charAt(left) == text.charAt(right)
            && matches(text, left + 1, right - 1);
    }
}
