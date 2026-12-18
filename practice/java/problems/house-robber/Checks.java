class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(12, new Solution().rob(ints(2, 7, 9, 3, 1)));
        expect(8, new Solution().rob(ints(8)));
    }
}
