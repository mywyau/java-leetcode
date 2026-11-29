class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(2, new Solution().coinChange(ints(1, 3, 4), 6));
        expect(-1, new Solution().coinChange(ints(2), 3));
        expect(0, new Solution().coinChange(ints(5), 0));
    }
}
