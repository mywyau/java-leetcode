class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(list(3, 3, 1), solution.positives(ints(3, 0, -2, 3, 1)));
        expect(list(), solution.positives(ints(-4, 0)));
        expect(list(), solution.positives(ints()));
    }
}
