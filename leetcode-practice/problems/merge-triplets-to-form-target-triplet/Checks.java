class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().mergeTriplets(matrix(ints(2, 1, 3), ints(1, 4, 2)), ints(2, 4, 3)));
        expect(false, new Solution().mergeTriplets(matrix(ints(3, 4, 3), ints(2, 1, 2)), ints(2, 4, 3)));
    }
}
