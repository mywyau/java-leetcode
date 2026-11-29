class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(0, 1, 1, 2, 1, 2), new Solution().countBits(5));
        expect(ints(0), new Solution().countBits(0));
    }
}
