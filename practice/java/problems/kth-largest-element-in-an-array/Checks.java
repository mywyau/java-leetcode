class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(7, new Solution().findKthLargest(ints(9, 7, 7, 2), 3));
        expect(-4, new Solution().findKthLargest(ints(-4, -2), 2));
    }
}
