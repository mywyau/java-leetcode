class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(500, solution.withdraw(750, 250));
        expect(0, solution.withdraw(750, 750));

        for (int amount : ints(0, -50, 751)) {
            try {
                solution.withdraw(750, amount);
                throw new AssertionError("Expected IllegalArgumentException for amount " + amount);
            } catch (IllegalArgumentException expected) {
                // This amount must be rejected.
            }
        }
    }
}
