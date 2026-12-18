class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(0, 2, 1), new Solution().findOrder(3, matrix(ints(2, 0), ints(1, 2))));
        expect(ints(), new Solution().findOrder(2, matrix(ints(0, 1), ints(1, 0))));
    }
}
