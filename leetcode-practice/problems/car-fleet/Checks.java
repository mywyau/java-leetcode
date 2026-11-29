class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(1, new Solution().carFleet(10, ints(6, 2), ints(2, 4)));
        expect(2, new Solution().carFleet(12, ints(8, 2), ints(2, 1)));
    }
}
