class Checks extends PracticeChecks {
    public static void main(String[] args) {
        groups(list(list(-2, 0, 2), list(-2, 1, 1)), new Solution().threeSum(ints(-2, 0, 1, 1, 2)));
        groups(list(list(0, 0, 0)), new Solution().threeSum(ints(0, 0, 0, 0)));
    }
}
