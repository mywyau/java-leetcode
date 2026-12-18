class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(2, solution.firstNegative(ints(8, 0, -5, -2)));
        expect(0, solution.firstNegative(ints(-7)));
        expect(-1, solution.firstNegative(ints(0, 5)));
        expect(-1, solution.firstNegative(ints()));
    }
}
