class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(4, solution.countDigits(4027));
        expect(1, solution.countDigits(0));
        expect(1, solution.countDigits(9));
        expect(2, solution.countDigits(10));
        expect(3, solution.countDigits(100));
        expect(10, solution.countDigits(Integer.MAX_VALUE));
    }
}
