class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyOrder(list("p", "q", "r", "s"), new Solution().letterCombinations("7"));
        anyOrder(list("ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"),
                new Solution().letterCombinations("23"));
    }
}
