class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().isNStraightHand(ints(1, 2, 2, 3, 3, 4), 3));
        expect(false, new Solution().isNStraightHand(ints(1, 2, 4, 5), 4));
    }
}
