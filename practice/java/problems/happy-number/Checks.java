class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().isHappy(19));
        expect(false, new Solution().isHappy(2));
    }
}
