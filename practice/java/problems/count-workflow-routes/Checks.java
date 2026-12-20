class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Task IDs are not a topological order.
        expect(3, solution.countRoutes(6, matrix(ints(4, 2), ints(4, 0), ints(2, 0), ints(2, 5), ints(0, 5)), 4, 5));

        // Count shared branch once per path.
        expect(3, solution.countRoutes(4, matrix(ints(0, 1), ints(0, 2), ints(1, 2), ints(1, 3), ints(2, 3)), 0, 3));

        // Cannot reach destination.
        expect(0, solution.countRoutes(4, matrix(ints(0, 1), ints(2, 3)), 0, 3));

        // One empty path.
        expect(1, solution.countRoutes(2, matrix(ints(0, 1)), 1, 1));

        // Path count exceeds the modulus.
        int layers = 31;
        int[][] links = new int[4 * layers][];
        for (int layer = 0; layer < layers; layer++) {
            int start = 3 * layer;
            links[4 * layer] = ints(start, start + 1);
            links[4 * layer + 1] = ints(start, start + 2);
            links[4 * layer + 2] = ints(start + 1, start + 3);
            links[4 * layer + 3] = ints(start + 2, start + 3);
        }
        expect(147483634, solution.countRoutes(3 * layers + 1, links, 0, 3 * layers));
    }
}
