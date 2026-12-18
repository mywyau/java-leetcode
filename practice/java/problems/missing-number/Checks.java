class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(2, new Solution().missingNumber(ints(3, 0, 1)));
        expect(1, new Solution().missingNumber(ints(0)));
    }
}
