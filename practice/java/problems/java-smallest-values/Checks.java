class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(list(-1, -1, 3), solution.smallest(ints(5, -1, 3, -1), 3));
        expect(list(1, 4), solution.smallest(ints(4, 1), 5));
        expect(list(), solution.smallest(ints(1, 2), 0));
        expect(list(), solution.smallest(ints(), 2));
    }
}
