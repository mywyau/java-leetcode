class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(0, solution.count(ints(), 2));
        expect(1, solution.count(ints(2), 2));
        expect(0, solution.count(ints(7), 2));
        expect(3, solution.count(ints(2, 7, 2, 2, 4), 2));
        expect(4, solution.count(ints(0, 0, 0, 0), 0));
        expect(1, solution.count(ints(12, 1, -2, 4, 8, 3), -2));

        int[] numbers = ints(7, 3, 5);
        solution.count(numbers, 3);
        expect(ints(7, 3, 5), numbers);
    }
}
