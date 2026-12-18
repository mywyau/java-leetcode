class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(12, new Solution().maxArea(ints(4, 1, 2, 4)));
        expect(2, new Solution().maxArea(ints(2, 8)));
    }
}
