class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().validTree(3, matrix(ints(0, 1), ints(1, 2))));
        expect(false, new Solution().validTree(4, matrix(ints(0, 1), ints(1, 2), ints(2, 0))));
        expect(false, new Solution().validTree(3, matrix(ints(0, 1))));
    }
}
