class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(2, solution.countServes(strings("Jo", "serve", "serve", "Li")));
        expect(0, solution.countServes(strings()));
        expect(0, solution.countServes(strings("Sam", "Jo")));
        expect(1, solution.countServes(strings(new String("serve"))));
    }
}
