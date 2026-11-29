class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyOrder(list("cat", "car"),
                new Solution().findWords(chars("cat", "xrx"), strings("cat", "car", "cac", "dog")));
        anyOrder(list(), new Solution().findWords(chars("a"), strings("aa")));
    }
}
