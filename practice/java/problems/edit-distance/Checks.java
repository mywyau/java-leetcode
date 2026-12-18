class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().minDistance("kitten", "sitting"));
        expect(3, new Solution().minDistance("", "abc"));
    }
}
