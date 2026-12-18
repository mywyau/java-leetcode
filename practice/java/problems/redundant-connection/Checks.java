class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(2, 3),
                new Solution().findRedundantConnection(matrix(ints(1, 2), ints(1, 3), ints(2, 3))));
        expect(ints(1, 4), new Solution()
                .findRedundantConnection(matrix(ints(1, 2), ints(2, 3), ints(3, 4), ints(1, 4))));
    }
}
