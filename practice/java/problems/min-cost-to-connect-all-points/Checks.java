class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(6, new Solution().minCostConnectPoints(matrix(ints(0, 0), ints(2, 0), ints(2, 4))));
        expect(0, new Solution().minCostConnectPoints(matrix(ints(-1, 3))));
    }
}
