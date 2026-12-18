class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyOrder(list(list(".Q..", "...Q", "Q...", "..Q."), list("..Q.", "Q...", "...Q", ".Q..")),
                new Solution().solveNQueens(4));
        anyOrder(list(), new Solution().solveNQueens(2));
    }
}
