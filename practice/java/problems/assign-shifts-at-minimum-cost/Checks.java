class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Greedy first choice is worse.
        expect(5, solution.minimumAssignmentCost(matrix(ints(1, 2, 8), ints(2, 10, 9), ints(3, 1, 1))));

        // Two workers prefer the same shift.
        expect(6, solution.minimumAssignmentCost(matrix(ints(1, 5), ints(1, 6))));

        // Diagonal assignment with no cost.
        expect(0, solution.minimumAssignmentCost(matrix(ints(0, 9), ints(7, 0))));

        // One worker.
        expect(4, solution.minimumAssignmentCost(matrix(ints(4))));

        // No workers.
        expect(0, solution.minimumAssignmentCost(matrix()));
    }
}
