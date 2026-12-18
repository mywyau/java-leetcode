class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(5,
                new Solution().networkDelayTime(matrix(ints(1, 2, 2), ints(2, 3, 3), ints(1, 3, 8)), 3, 1));
        expect(-1, new Solution().networkDelayTime(matrix(ints(1, 2, 1)), 2, 2));
    }
}
