class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(list("Jo", "Li"), solution.arrivingNames(strings("Jo", "serve", "Li", "close", "Sam")));
        expect(list(), solution.arrivingNames(strings("close", "Sam")));
        expect(list("Li", "Li"), solution.arrivingNames(strings("serve", "Li", "Li", "serve")));
        expect(list(), solution.arrivingNames(strings()));
    }
}
