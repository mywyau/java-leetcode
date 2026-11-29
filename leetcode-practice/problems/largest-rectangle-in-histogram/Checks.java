class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(6, new Solution().largestRectangleArea(ints(2, 2, 2)));
        expect(5, new Solution().largestRectangleArea(ints(2, 1, 5)));
    }
}
