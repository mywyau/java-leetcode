class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(1L, solution.factorial(0));
        expect(1L, solution.factorial(1));
        expect(24L, solution.factorial(4));
        expect(3628800L, solution.factorial(10));
        expect(2432902008176640000L, solution.factorial(20));
    }
}
