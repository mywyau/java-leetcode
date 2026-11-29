class Checks extends PracticeChecks {
    public static void main(String[] args) {
        groups(list(list(), list(2), list(2, 2)), new Solution().subsetsWithDup(ints(2, 2)));
        groups(list(list(), list(0)), new Solution().subsetsWithDup(ints(0)));
    }
}
