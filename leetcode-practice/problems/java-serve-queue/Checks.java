class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(list("Jo", "Li"), solution.serve(strings("Jo", "Li", "serve", "Sam", "serve")));
        expect(list("Jo", "Jo"), solution.serve(strings("serve", "Jo", "Jo", "serve", "serve", "serve")));
        expect(list(), solution.serve(strings("Li")));
        expect(list(), solution.serve(strings()));
    }
}
