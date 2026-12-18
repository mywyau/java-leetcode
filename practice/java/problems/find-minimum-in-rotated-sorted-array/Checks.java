class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(1, new Solution().findMin(ints(5, 6, 1, 2, 3)));
        expect(2, new Solution().findMin(ints(2, 4, 8)));
    }
}
