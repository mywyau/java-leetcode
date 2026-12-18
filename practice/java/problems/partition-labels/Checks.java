class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(list(3, 1, 2), new Solution().partitionLabels("abacdd"));
        expect(list(4), new Solution().partitionLabels("abba"));
    }
}
