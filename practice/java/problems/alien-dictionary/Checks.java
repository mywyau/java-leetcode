class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect("abc", new Solution().alienOrder(strings("a", "b", "c")));
        expect("", new Solution().alienOrder(strings("abc", "ab")));
        expect("", new Solution().alienOrder(strings("a", "b", "a")));
    }
}
