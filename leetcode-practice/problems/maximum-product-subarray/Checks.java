class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(24, new Solution().maxProduct(ints(-2, 3, -4)));
        expect(0, new Solution().maxProduct(ints(-2, 0, -1)));
    }
}
