class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(4, new Solution().change(5, ints(1, 2, 5)));
        expect(1, new Solution().change(0, ints(2)));
        expect(0, new Solution().change(3, ints(2)));
    }
}
