class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(list(1, 2, 3, 6, 5, 4), new Solution().spiralOrder(matrix(ints(1, 2, 3), ints(4, 5, 6))));
        expect(list(1, 2), new Solution().spiralOrder(matrix(ints(1), ints(2))));
    }
}
