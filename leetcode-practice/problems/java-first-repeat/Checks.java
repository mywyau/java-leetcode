class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect("blue", solution.firstRepeat(strings("red", "blue", "blue", "red")));
        expect("a", solution.firstRepeat(strings("a", "A", new String("a"))));
        expect("", solution.firstRepeat(strings("red", "green")));
        expect("", solution.firstRepeat(strings()));
    }
}
