class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Mixed sizes and repeated minima.
        expect(ints(-9, -2, -9, -3, -9, -9),
            solution.rangeMinimums(ints(-2, 5, -9, -9, 0, -3), matrix(ints(0, 5), ints(0, 1), ints(1, 4), ints(4, 5), ints(2, 2), ints(3, 5))));

        // Windows with different endpoints.
        expect(ints(-2, 3, -2),
            solution.rangeMinimums(ints(5, -2, 7, 3), matrix(ints(0, 2), ints(2, 3), ints(1, 1))));

        // Last element is the minimum.
        expect(ints(-5, -5), solution.rangeMinimums(ints(4, 3, 2, 1, -5), matrix(ints(1, 4), ints(0, 4))));

        // No queries.
        expect(ints(), solution.rangeMinimums(ints(), matrix()));
    }
}
