class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().minCostClimbingStairs(ints(1, 9, 1, 9, 1)));
        expect(2, new Solution().minCostClimbingStairs(ints(8, 2)));
    }
}
