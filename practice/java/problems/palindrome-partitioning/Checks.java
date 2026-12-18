class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyOrder(list(list("a", "a", "b"), list("aa", "b")), new Solution().partition("aab"));
        anyOrder(list(list("z")), new Solution().partition("z"));
    }
}
