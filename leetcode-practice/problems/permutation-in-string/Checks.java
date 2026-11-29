class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().checkInclusion("aab", "xxabax"));
        expect(false, new Solution().checkInclusion("aab", "abxxa"));
    }
}
