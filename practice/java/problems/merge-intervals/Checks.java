class Checks extends PracticeChecks {
    public static void main(String[] args) {
        rowsAny(matrix(ints(1, 6), ints(8, 9)),
                new Solution().merge(matrix(ints(3, 6), ints(8, 9), ints(1, 3))));
        rowsAny(matrix(ints(1, 5)), new Solution().merge(matrix(ints(1, 5), ints(2, 3))));
    }
}
