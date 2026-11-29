class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().rob(ints(2, 3, 2)));
        expect(4, new Solution().rob(ints(1, 2, 3, 1)));
        expect(7, new Solution().rob(ints(7)));
    }
}
