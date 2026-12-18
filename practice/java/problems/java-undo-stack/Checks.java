class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect("ac", solution.applyEdits(strings("a", "b", "undo", "c")));
        expect("a", solution.applyEdits(strings("undo", "a", "a", "undo")));
        expect("", solution.applyEdits(strings("x", "undo", "undo")));
        expect("", solution.applyEdits(strings()));
    }
}
