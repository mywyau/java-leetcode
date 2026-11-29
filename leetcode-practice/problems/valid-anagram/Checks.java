class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().isAnagram("dusty", "study"));
        expect(false, new Solution().isAnagram("abb", "aab"));
    }
}
