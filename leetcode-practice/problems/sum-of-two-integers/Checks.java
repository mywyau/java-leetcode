class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(4, new Solution().getSum(-3, 7));
        expect(-7, new Solution().getSum(-3, -4));
    }
}
