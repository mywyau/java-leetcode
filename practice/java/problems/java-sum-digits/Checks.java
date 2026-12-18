class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(13, solution.sumDigits(4027));
        expect(0, solution.sumDigits(0));
        expect(9, solution.sumDigits(9));
        expect(46, solution.sumDigits(Integer.MAX_VALUE));
    }
}
