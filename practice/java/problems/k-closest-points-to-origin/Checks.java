class Checks extends PracticeChecks {
    public static void main(String[] args) {
        rowsAny(matrix(ints(1, 0), ints(0, -2)),
                new Solution().kClosest(matrix(ints(8, 8), ints(0, -2), ints(1, 0)), 2));
        rowsAny(matrix(ints(-1, -1)), new Solution().kClosest(matrix(ints(-1, -1)), 1));
    }
}
