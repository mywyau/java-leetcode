class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Indirect paths and zero-time road.
        expect(ints(2, 1, 0, 1, 3, -1),
            solution.deliveryTimes(6, matrix(ints(2, 0, 4), ints(2, 1, 1), ints(1, 0, 1), ints(0, 3, 5), ints(1, 3, 0), ints(3, 4, 2)), 2));

        // Parallel roads.
        expect(ints(0, 1, 3), solution.deliveryTimes(3, matrix(ints(0, 1, 8), ints(0, 1, 1), ints(1, 2, 2)), 0));

        // Roads are one way.
        expect(ints(-1, 0), solution.deliveryTimes(2, matrix(ints(0, 1, 4)), 1));

        // Just the start.
        expect(ints(0), solution.deliveryTimes(1, matrix(), 0));
    }
}
