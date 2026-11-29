class Checks extends PracticeChecks {
    public static void main(String[] args) {
        groups(list(list(), list(1), list(3), list(1, 3)), new Solution().subsets(ints(1, 3)));
        groups(list(list(), list(0)), new Solution().subsets(ints(0)));
    }
}
