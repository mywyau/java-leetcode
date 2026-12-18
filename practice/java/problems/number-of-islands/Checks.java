class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(2, new Solution().numIslands(chars("110", "000", "011")));
        expect(2, new Solution().numIslands(chars("10", "01")));
    }
}
