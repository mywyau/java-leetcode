class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(3, solution.firstRepeat(ints(8, 3, 3, 8)));
        expect(-2, solution.firstRepeat(ints(-2, 0, -2, 0)));
        expect(0, solution.firstRepeat(ints(0, 0)));
        expect(null, solution.firstRepeat(ints(4, 2, 1)));
        expect(null, solution.firstRepeat(ints()));
    }
}
