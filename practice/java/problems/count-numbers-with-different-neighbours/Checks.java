class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Zero is excluded.
        expect(0, solution.countDistinctNeighbours(0));

        // All single digits count.
        expect(9, solution.countDistinctNeighbours(9));

        // A repeated pair.
        expect(19, solution.countDistinctNeighbours(20));

        // Leading zeroes do not count as a pair.
        expect(90, solution.countDistinctNeighbours(100));

        // Internal zero is allowed.
        expect(91, solution.countDistinctNeighbours(101));

        // An exact power of ten.
        expect(819, solution.countDistinctNeighbours(1000));

        // Large limit.
        expect(435848049, solution.countDistinctNeighbours(1000000000));
    }
}
