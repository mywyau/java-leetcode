class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect("review", solution.band(0));
        expect("review", solution.band(49));
        expect("retry", solution.band(50));
        expect("retry", solution.band(69));
        expect("pass", solution.band(70));
        expect("pass", solution.band(100));
    }
}
