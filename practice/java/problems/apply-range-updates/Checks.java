class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Overlapping ranges.
        expect(ints(5, 2, 1, 1, -1), solution.applyUpdates(5, matrix(ints(1, 3, 2), ints(2, 4, -1), ints(0, 0, 5))));

        // Whole range and cancellation.
        expect(ints(0, 0, 9), solution.applyUpdates(3, matrix(ints(0, 2, 4), ints(0, 2, -4), ints(2, 2, 9))));

        // No updates.
        expect(ints(0, 0, 0), solution.applyUpdates(3, matrix()));

        // Empty array.
        expect(ints(), solution.applyUpdates(0, matrix()));
    }
}
