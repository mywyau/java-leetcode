class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(matrix(ints(1, 7), ints(9, 10)),
                new Solution().insert(matrix(ints(1, 2), ints(4, 7), ints(9, 10)), ints(2, 5)));
        expect(matrix(ints(3, 4)), new Solution().insert(matrix(), ints(3, 4)));
    }
}
