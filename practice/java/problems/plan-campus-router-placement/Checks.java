class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Best solution balances different branches.
        expect(15,
            solution.maximumCoverageScore(ints(4, 6, 5, 7, 3), matrix(ints(0, 1), ints(0, 2), ints(1, 3), ints(1, 4))));

        // Path beats the highest individual score.
        expect(9, solution.maximumCoverageScore(ints(4, 6, 5), matrix(ints(0, 1), ints(1, 2))));

        // One large central score.
        expect(20, solution.maximumCoverageScore(ints(20, 3, 5, 7), matrix(ints(0, 1), ints(0, 2), ints(0, 3))));

        // Choose none with negative scores.
        expect(0, solution.maximumCoverageScore(ints(-4, -2), matrix(ints(0, 1))));

        // No buildings.
        expect(0, solution.maximumCoverageScore(ints(), matrix()));
    }
}
