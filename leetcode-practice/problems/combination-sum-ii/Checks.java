class Checks extends PracticeChecks {
    public static void main(String[] args) {
        groups(list(list(1, 1, 2), list(1, 3)), new Solution().combinationSum2(ints(1, 1, 2, 3), 4));
        groups(list(), new Solution().combinationSum2(ints(2), 4));
    }
}
