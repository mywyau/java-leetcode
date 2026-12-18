class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyOrder(list("(())", "()()"), new Solution().generateParenthesis(2));
        anyOrder(list("()"), new Solution().generateParenthesis(1));
    }
}
