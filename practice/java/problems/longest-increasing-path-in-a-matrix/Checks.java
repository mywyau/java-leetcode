class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(4, new Solution().longestIncreasingPath(matrix(ints(1, 2), ints(4, 3))));
        expect(1, new Solution().longestIncreasingPath(matrix(ints(9, 9))));
    }
}
