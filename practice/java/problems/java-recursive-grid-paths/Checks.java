class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(1, solution.countPaths(1, 1));
        expect(1, solution.countPaths(1, 8));
        expect(1, solution.countPaths(6, 1));
        expect(2, solution.countPaths(2, 2));
        expect(3, solution.countPaths(2, 3));
        expect(10, solution.countPaths(3, 4));
        expect(48620, solution.countPaths(10, 10));
    }
}
