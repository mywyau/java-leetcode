class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(5, new Solution().findTargetSumWays(ints(1, 1, 1, 1, 1), 3));
        expect(4, new Solution().findTargetSumWays(ints(0, 0, 2), 2));
    }
}
