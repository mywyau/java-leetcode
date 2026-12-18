class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        char[][] seats = chars("OX", "O", "");
        expect(true, solution.isAvailable(seats, 0, 0));
        expect(false, solution.isAvailable(seats, 0, 1));
        expect(true, solution.isAvailable(seats, 1, 0));
        expect(false, solution.isAvailable(seats, 1, 1));
        expect(false, solution.isAvailable(seats, 2, 0));
        expect(false, solution.isAvailable(seats, 3, 0));
        expect(false, solution.isAvailable(seats, -1, 0));
        expect(false, solution.isAvailable(seats, 0, -1));
        expect(false, solution.isAvailable(chars(), 0, 0));
    }
}
