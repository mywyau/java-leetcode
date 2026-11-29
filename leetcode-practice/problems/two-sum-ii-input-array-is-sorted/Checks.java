class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(2, 4), new Solution().twoSum(ints(-4, 1, 3, 6), 7));
        expect(ints(1, 2), new Solution().twoSum(ints(3, 3), 6));
    }
}
