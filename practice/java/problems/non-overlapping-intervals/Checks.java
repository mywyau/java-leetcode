class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(1, new Solution().eraseOverlapIntervals(matrix(ints(1, 3), ints(2, 4), ints(3, 5))));
        expect(0, new Solution().eraseOverlapIntervals(matrix(ints(1, 2), ints(2, 3))));
    }
}
