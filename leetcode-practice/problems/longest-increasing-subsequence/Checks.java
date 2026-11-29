class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().lengthOfLIS(ints(5, 1, 4, 2, 3)));
        expect(1, new Solution().lengthOfLIS(ints(2, 2, 2)));
    }
}
