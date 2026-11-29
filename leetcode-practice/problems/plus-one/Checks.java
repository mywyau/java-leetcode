class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(1, 0, 0), new Solution().plusOne(ints(9, 9)));
        expect(ints(4, 3), new Solution().plusOne(ints(4, 2)));
    }
}
