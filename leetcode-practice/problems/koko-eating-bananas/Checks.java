class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(4, new Solution().minEatingSpeed(ints(3, 6, 7, 11), 8));
        expect(9, new Solution().minEatingSpeed(ints(9, 2), 2));
    }
}
