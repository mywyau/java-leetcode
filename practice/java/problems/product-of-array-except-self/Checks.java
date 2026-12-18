class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(12, 8, 6), new Solution().productExceptSelf(ints(2, 3, 4)));
        expect(ints(0, -6, 0), new Solution().productExceptSelf(ints(-2, 0, 3)));
    }
}
