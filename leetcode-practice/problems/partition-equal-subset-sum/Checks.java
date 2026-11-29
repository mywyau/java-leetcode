class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().canPartition(ints(1, 5, 11, 5)));
        expect(false, new Solution().canPartition(ints(2, 2, 3, 5)));
    }
}
