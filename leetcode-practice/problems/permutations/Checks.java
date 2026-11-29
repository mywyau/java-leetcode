class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyOrder(list(list(2, 5), list(5, 2)), new Solution().permute(ints(2, 5)));
        anyOrder(list(list(8)), new Solution().permute(ints(8)));
    }
}
