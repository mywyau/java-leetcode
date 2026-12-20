class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Newly available tasks change the order.
        expect(ints(2, 3, 1, 0), solution.scheduleTasks(4, matrix(ints(0, 1), ints(1, 3))));

        // Task with two prerequisites.
        expect(ints(0, 1, 2, 3, 4), solution.scheduleTasks(5, matrix(ints(2, 0), ints(2, 1), ints(3, 1))));

        // Cycle with an independent task.
        expect(ints(), solution.scheduleTasks(3, matrix(ints(0, 1), ints(1, 0))));

        // No prerequisites.
        expect(ints(0, 1, 2), solution.scheduleTasks(3, matrix()));

        // No tasks.
        expect(ints(), solution.scheduleTasks(0, matrix()));
    }
}
