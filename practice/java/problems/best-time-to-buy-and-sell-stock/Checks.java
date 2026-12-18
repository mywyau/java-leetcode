class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(6, new Solution().maxProfit(ints(8, 2, 4, 1, 7)));
        expect(0, new Solution().maxProfit(ints(4, 3, 1)));
    }
}
