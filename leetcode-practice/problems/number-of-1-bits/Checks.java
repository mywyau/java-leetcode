class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().hammingWeight(11));
        expect(1, new Solution().hammingWeight(64));
    }
}
