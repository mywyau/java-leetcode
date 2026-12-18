class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(list(1, 2), solution.servePositions(strings("Jo", "serve", "serve", "Li")));
        expect(list(0, 2), solution.servePositions(strings(new String("serve"), "Jo", "serve")));
        expect(list(), solution.servePositions(strings()));
        expect(list(), solution.servePositions(strings("Jo")));
    }
}
