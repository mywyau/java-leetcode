class Checks extends PracticeChecks {
    public static void main(String[] args) {
        char[][] board = chars("XXXX", "XOOX", "XXXX", "XOXX");
        new Solution().solve(board);
        expect(chars("XXXX", "XXXX", "XXXX", "XOXX"), board);
        char[][] row = chars("OO");
        new Solution().solve(row);
        expect(chars("OO"), row);
    }
}
