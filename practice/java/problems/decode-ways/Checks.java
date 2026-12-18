class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().numDecodings("226"));
        expect(1, new Solution().numDecodings("10"));
        expect(0, new Solution().numDecodings("06"));
    }
}
