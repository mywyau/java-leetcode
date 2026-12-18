class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().checkValidString("(*))"));
        expect(false, new Solution().checkValidString(")*("));
        expect(true, new Solution().checkValidString("*"));
    }
}
