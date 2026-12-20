class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Six choices across both pairs.
        expect(6, solution.countMatchingWeights(ints(1, 2), ints(0, -1), ints(-2, -1), ints(0, 1), 0));

        // Duplicate positions count separately.
        expect(2, solution.countMatchingWeights(ints(1), ints(2), ints(-2, -1), ints(0, 0), 1));

        // Four sets of duplicates.
        expect(16, solution.countMatchingWeights(ints(0, 0), ints(0, 0), ints(0, 0), ints(0, 0), 0));

        // No matching combination.
        expect(0, solution.countMatchingWeights(ints(1), ints(2), ints(3), ints(4), 0));

        // Empty depot.
        expect(0, solution.countMatchingWeights(ints(1), ints(), ints(3), ints(4), 8));
    }
}
