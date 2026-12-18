class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(0L, solution.sum(ints()));
        expect(-6L, solution.sum(ints(-6)));
        expect(9L, solution.sum(ints(4, -2, 7)));
        expect(0L, solution.sum(ints(2, -2, 0)));
        expect(4294967294L, solution.sum(ints(Integer.MAX_VALUE, Integer.MAX_VALUE)));

        int[] numbers = ints(4, -2, 7);
        solution.sum(numbers);
        expect(ints(4, -2, 7), numbers);
    }
}
