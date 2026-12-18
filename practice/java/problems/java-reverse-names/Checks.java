class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(list("Sam", "Li", "Jo"), solution.reverseNames(strings("Jo", "Li", "Sam")));
        expect(list(), solution.reverseNames(strings()));
        expect(list("Jo"), solution.reverseNames(strings("Jo")));
        expect(list("Li", "Jo", "Jo"), solution.reverseNames(strings("Jo", "Jo", "Li")));
    }
}
