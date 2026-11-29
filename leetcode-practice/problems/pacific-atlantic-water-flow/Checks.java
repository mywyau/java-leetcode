class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyOrder(list(list(0, 1), list(1, 0), list(1, 1)),
                new Solution().pacificAtlantic(matrix(ints(1, 2), ints(3, 4))));
        anyOrder(list(list(0, 0)), new Solution().pacificAtlantic(matrix(ints(8))));
    }
}
