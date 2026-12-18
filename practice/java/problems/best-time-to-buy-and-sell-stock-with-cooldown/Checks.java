class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().maxProfit(ints(1, 2, 3, 0, 2)));
        expect(0, new Solution().maxProfit(ints(5, 4, 3)));
    }
}
