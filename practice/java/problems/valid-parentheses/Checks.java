class Checks {
    public static void main(String[] args) {
        check("([]){}", true);
        check("([)]", false);
        check(")", false);
        check("(()", false);
        check("(]", false);
        check("()[]{}", true);
    }

    private static void check(String input, boolean expected) {
        boolean actual = new Solution().isValid(input);
        if (actual != expected) {
            throw new AssertionError("For " + input + ", expected " + expected + ", got " + actual);
        }
    }
}
