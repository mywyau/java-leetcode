class Checks extends PracticeChecks {
    public static void main(String[] args) {
        groups(list(list(2, 2, 3), list(7)), new Solution().combinationSum(ints(2, 3, 7), 7));
        groups(list(), new Solution().combinationSum(ints(3, 5), 2));
    }
}
