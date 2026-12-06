class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(3, solution.countHalvings(9));
        expect(0, solution.countHalvings(1));
        expect(1, solution.countHalvings(2));
        expect(4, solution.countHalvings(16));
        expect(1, solution.countHalvings(3));
    }
}
