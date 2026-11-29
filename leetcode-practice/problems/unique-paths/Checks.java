class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(6, new Solution().uniquePaths(3, 3));
        expect(1, new Solution().uniquePaths(1, 7));
    }
}
