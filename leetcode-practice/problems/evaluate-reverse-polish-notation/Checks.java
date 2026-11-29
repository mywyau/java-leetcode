class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(-2, new Solution().evalRPN(strings("7", "-3", "/")));
        expect(13, new Solution().evalRPN(strings("3", "5", "2", "*", "+")));
    }
}
