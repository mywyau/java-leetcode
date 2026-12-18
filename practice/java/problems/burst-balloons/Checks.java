class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(167, new Solution().maxCoins(ints(3, 1, 5, 8)));
        expect(10, new Solution().maxCoins(ints(1, 5)));
    }
}
