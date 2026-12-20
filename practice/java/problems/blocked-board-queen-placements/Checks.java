class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Both standard four-by-four arrangements.
        expect(2, solution.countArrangements(4, matrix()));

        // One valid first move is blocked.
        expect(1, solution.countArrangements(4, matrix(ints(0, 1))));

        // Both valid first moves are blocked.
        expect(0, solution.countArrangements(4, matrix(ints(0, 1), ints(0, 2))));

        // Larger unblocked board.
        expect(10, solution.countArrangements(5, matrix()));

        // One blocked square.
        expect(0, solution.countArrangements(1, matrix(ints(0, 0))));

        // Empty board.
        expect(1, solution.countArrangements(0, matrix()));
    }
}
