class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().countComponents(5, matrix(ints(0, 2), ints(2, 3))));
        expect(1, new Solution().countComponents(1, matrix()));
    }
}
