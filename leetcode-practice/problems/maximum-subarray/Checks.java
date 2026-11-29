class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(7, new Solution().maxSubArray(ints(-3, 4, -2, 5, -9)));
        expect(-2, new Solution().maxSubArray(ints(-5, -2, -8)));
    }
}
