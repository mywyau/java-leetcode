class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        int[] ids = ints(7, 2, 7, 0);
        expect(strings("Label for 7", "Label for 2", "Label for 7", "Label for 0"), solution.createLabels(ids));
        expect(ints(7, 2, 7, 0), ids);
        expect(strings(), solution.createLabels(ints()));
    }
}
