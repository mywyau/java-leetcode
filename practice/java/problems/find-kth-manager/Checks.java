class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Root in middle and beyond the chain.
        expect(ints(3, 1, 0, 2, -1, 2, -1, 0),
            solution.kthManagers(ints(2, 0, -1, 1, 2, 1), matrix(ints(3, 0), ints(3, 1), ints(3, 2), ints(3, 3), ints(3, 4), ints(4, 1), ints(2, 1000000000), ints(5, 2))));

        // A jump using multiple powers of two.
        expect(ints(2, 0, -1),
            solution.kthManagers(ints(-1, 0, 1, 2, 3, 4, 5, 6), matrix(ints(7, 5), ints(7, 7), ints(7, 8))));

        // One employee.
        expect(ints(0, -1), solution.kthManagers(ints(-1), matrix(ints(0, 0), ints(0, 1))));

        // No requests.
        expect(ints(), solution.kthManagers(ints(-1), matrix()));
    }
}
