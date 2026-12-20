class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Duplicates count separately.
        expect(5, solution.kthFastest(ints(8, 3, 5, 3, 9), 3));

        // Tied fastest times.
        expect(0, solution.kthFastest(ints(4, 0, 7, 0), 2));

        // Last rank.
        expect(9, solution.kthFastest(ints(3, 2, 1, 9), 4));

        // One time.
        expect(6, solution.kthFastest(ints(6), 1));

        // All times equal.
        expect(4, solution.kthFastest(ints(4, 4, 4, 4), 3));
    }
}
