class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(12, solution.sumAlternateSeats(ints(3, 9, 4, 8, 5)));
        expect(0, solution.sumAlternateSeats(ints()));
        expect(-4, solution.sumAlternateSeats(ints(-4)));
        expect(1, solution.sumAlternateSeats(ints(3, 100, -2, 90)));
    }
}
