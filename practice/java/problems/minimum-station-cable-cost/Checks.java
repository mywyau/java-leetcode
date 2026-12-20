class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Choose cheap edges and skip a cycle.
        expect(6,
            solution.minimumCableCost(4, matrix(ints(0, 1, 3), ints(1, 2, 1), ints(1, 3, 8), ints(2, 3, 2), ints(0, 3, 7), ints(1, 3, 2))));

        // Disconnected stations.
        expect(-1, solution.minimumCableCost(4, matrix(ints(0, 1, 2), ints(2, 3, 4))));

        // Parallel cables and a free connection.
        expect(1, solution.minimumCableCost(3, matrix(ints(0, 1, 8), ints(0, 1, 1), ints(0, 2, 0))));

        // One station.
        expect(0, solution.minimumCableCost(1, matrix()));

        // No stations.
        expect(0, solution.minimumCableCost(0, matrix()));
    }
}
