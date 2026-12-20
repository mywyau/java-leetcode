class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Merges and redundant links.
        expect(ints(5, 4, 3, 3, 3, 2, 1),
            solution.componentsAfterLinks(6, matrix(ints(0, 1), ints(2, 3), ints(1, 2), ints(3, 0), ints(4, 4), ints(4, 5), ints(0, 5))));

        // Self links.
        expect(ints(1, 1), solution.componentsAfterLinks(1, matrix(ints(0, 0), ints(0, 0))));

        // No links.
        expect(ints(), solution.componentsAfterLinks(3, matrix()));

        // No buildings.
        expect(ints(), solution.componentsAfterLinks(0, matrix()));
    }
}
