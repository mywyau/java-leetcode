class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(0L, solution.totalTickets(ints()));
        expect(7L, solution.totalTickets(ints(7)));
        expect(20L, solution.totalTickets(ints(12, 0, 8)));
        expect(4_000_000_000L, solution.totalTickets(ints(2_000_000_000, 2_000_000_000)));
        expect(2_147_483_648L, solution.totalTickets(ints(Integer.MAX_VALUE, 1)));
    }
}
