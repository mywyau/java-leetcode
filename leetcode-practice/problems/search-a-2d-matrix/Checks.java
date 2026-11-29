class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().searchMatrix(matrix(ints(1, 4, 8), ints(12, 15, 19)), 12));
        expect(false, new Solution().searchMatrix(matrix(ints(2, 5)), 3));
    }
}
