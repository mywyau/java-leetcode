class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().orangesRotting(matrix(ints(2, 1, 1), ints(0, 1, 1))));
        expect(-1, new Solution().orangesRotting(matrix(ints(2, 0, 1))));
        expect(0, new Solution().orangesRotting(matrix(ints(0, 2))));
    }
}
