class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect("408", new Solution().multiply("12", "34"));
        expect("0", new Solution().multiply("0", "902"));
    }
}
