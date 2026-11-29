class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(-3, new Solution().singleNumber(ints(5, -3, 2, 5, 2)));
        expect(8, new Solution().singleNumber(ints(8)));
    }
}
