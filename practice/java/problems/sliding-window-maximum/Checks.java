class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(4, 4, 3), new Solution().maxSlidingWindow(ints(1, 4, 2, 3), 2));
        expect(ints(-3, -5), new Solution().maxSlidingWindow(ints(-3, -5), 1));
    }
}
