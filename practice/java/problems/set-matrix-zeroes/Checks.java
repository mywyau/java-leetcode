class Checks extends PracticeChecks {
    public static void main(String[] args) {
        int[][] board = matrix(ints(1, 0, 3), ints(4, 5, 6));
        new Solution().setZeroes(board);
        expect(matrix(ints(0, 0, 0), ints(4, 0, 6)), board);
        board = matrix(ints(0));
        new Solution().setZeroes(board);
        expect(matrix(ints(0)), board);
    }
}
