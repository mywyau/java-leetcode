class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Updates can lower earlier peaks.
        expect(ints(-2, 7, -1, 9, 9),
            solution.rangePeaks(ints(-4, -2, -9, 7, -1), matrix(ints(1, 0, 2), ints(1, 1, 4), ints(0, 3, -10), ints(1, 1, 4), ints(0, 0, 9), ints(1, 0, 0), ints(1, 0, 4))));

        // Same position replaces previous value.
        expect(ints(5, -3),
            solution.rangePeaks(ints(5), matrix(ints(1, 0, 0), ints(0, 0, -1), ints(0, 0, -3), ints(1, 0, 0))));

        // Lowest allowed reading.
        expect(ints(-1000000, -1000000),
            solution.rangePeaks(ints(-1000000, -1000000), matrix(ints(1, 0, 1), ints(1, 1, 1))));

        // No queries.
        expect(ints(), solution.rangePeaks(ints(), matrix()));
    }
}
