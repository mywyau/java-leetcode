class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(2, new Solution().jump(ints(2, 3, 0, 1, 4)));
        expect(0, new Solution().jump(ints(0)));
    }
}
