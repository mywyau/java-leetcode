class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(-21, new Solution().reverse(-120));
        expect(0, new Solution().reverse(1534236469));
        expect(0, new Solution().reverse(0));
    }
}
