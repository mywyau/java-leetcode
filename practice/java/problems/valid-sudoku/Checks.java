class Checks extends PracticeChecks {
    public static void main(String[] args) {
        char[][] board = chars("1........", ".........", ".........", ".........", "....1....", ".........",
                ".........", ".........", ".........");
        expect(true, new Solution().isValidSudoku(board));
        board[1][1] = '1';
        expect(false, new Solution().isValidSudoku(board));
    }
}
