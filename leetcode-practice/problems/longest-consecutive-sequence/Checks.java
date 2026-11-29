class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(4, new Solution().longestConsecutive(ints(8, 2, 4, 1, 3, 2)));
        expect(0, new Solution().longestConsecutive(ints()));
    }
}
