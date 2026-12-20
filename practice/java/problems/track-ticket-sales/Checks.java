class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Interleaved updates and queries.
        expect(ints(11, 4, 0, 14),
            solution.trackSales(5, matrix(ints(0, 0, 4), ints(0, 3, 7), ints(1, 0, 3), ints(0, 3, -3), ints(1, 3, 4), ints(1, 1, 2), ints(0, 4, 10), ints(1, 1, 4))));

        // One day changes twice.
        expect(ints(0, -6, 3),
            solution.trackSales(1, matrix(ints(1, 0, 0), ints(0, 0, -6), ints(1, 0, 0), ints(0, 0, 9), ints(1, 0, 0))));

        // Only updates.
        expect(ints(), solution.trackSales(2, matrix(ints(0, 1, 10))));

        // Empty schedule.
        expect(ints(), solution.trackSales(0, matrix()));
    }
}
