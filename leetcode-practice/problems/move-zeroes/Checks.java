class Checks extends PracticeChecks {
    public static void main(String[] args) {
        check(ints(0, 3, 0, -1, 3), ints(3, -1, 3, 0, 0));
        check(ints(2, 0, 0, 1), ints(2, 1, 0, 0));
        check(ints(4, -2, 1), ints(4, -2, 1));
        check(ints(0, 0), ints(0, 0));
        check(ints(7), ints(7));
    }

    private static void check(int[] input, int[] expected) {
        new Solution().moveZeroes(input);
        expect(expected, input);
    }
}
