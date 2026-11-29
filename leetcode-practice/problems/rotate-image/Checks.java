class Checks extends PracticeChecks {
    public static void main(String[] args) {
        int[][] board = matrix(ints(1, 2, 3), ints(4, 5, 6), ints(7, 8, 9));
        new Solution().rotate(board);
        expect(matrix(ints(7, 4, 1), ints(8, 5, 2), ints(9, 6, 3)), board);
        int[][] one = matrix(ints(7));
        new Solution().rotate(one);
        expect(matrix(ints(7)), one);
    }
}
