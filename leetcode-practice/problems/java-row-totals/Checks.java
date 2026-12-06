class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(ints(5, 0, 8), solution.rowTotals(matrix(ints(2, 3), ints(), ints(4, -1, 5))));
        expect(ints(), solution.rowTotals(matrix()));
        expect(ints(0), solution.rowTotals(matrix(ints())));
        expect(ints(-3, 4), solution.rowTotals(matrix(ints(-3), ints(4))));
    }
}
