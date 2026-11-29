class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(1, 3, -1),
                new Solution().minInterval(matrix(ints(1, 5), ints(3, 3), ints(4, 6)), ints(3, 6, 8)));
        expect(ints(-1), new Solution().minInterval(matrix(ints(2, 2)), ints(1)));
    }
}
