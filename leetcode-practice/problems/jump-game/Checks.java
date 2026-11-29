class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().canJump(ints(2, 0, 1, 0)));
        expect(false, new Solution().canJump(ints(1, 0, 1)));
    }
}
