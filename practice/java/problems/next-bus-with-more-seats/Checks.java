class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Including equal counts.
        expect(ints(2, 1, 3, 2, 1, 0), solution.nextLargerWait(ints(3, 1, 4, 4, 2, 5)));

        // Nothing larger later.
        expect(ints(0, 0, 0, 0), solution.nextLargerWait(ints(5, 5, 3, 1)));

        // Increasing counts.
        expect(ints(1, 1, 0), solution.nextLargerWait(ints(1, 2, 3)));

        // No arrivals.
        expect(ints(), solution.nextLargerWait(ints()));
    }
}
