class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().maxAreaOfIsland(matrix(ints(1, 1, 0), ints(0, 1, 0), ints(1, 0, 1))));
        expect(0, new Solution().maxAreaOfIsland(matrix(ints(0, 0))));
    }
}
