class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(5, new Solution().climbStairs(4));
        expect(1, new Solution().climbStairs(1));
    }
}
