class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Cycles linked one way and isolated nodes.
        expect(4,
            solution.countMutualGroups(7, matrix(ints(0, 1), ints(1, 2), ints(2, 0), ints(2, 3), ints(3, 4), ints(4, 3), ints(4, 5), ints(5, 5))));

        // Single large cycle.
        expect(1, solution.countMutualGroups(4, matrix(ints(0, 1), ints(1, 2), ints(2, 3), ints(3, 0))));

        // Acyclic chain.
        expect(3, solution.countMutualGroups(3, matrix(ints(0, 1), ints(1, 2))));

        // Empty graph.
        expect(0, solution.countMutualGroups(0, matrix()));
    }
}
