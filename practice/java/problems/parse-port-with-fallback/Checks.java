class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(8080, solution.parsePort("  8080 ", 3000));
        expect(443, solution.parsePort("00443", 3000));
        expect(65535, solution.parsePort("65535", 3000));
        expect(1, solution.parsePort("1", 3000));
        expect(42, solution.parsePort("\t42\n", 3000));

        for (String text : strings("", "  ", "oops", "0", "65536", "9999999999999999999", "-1", "+80", "1_000", "8.5", "８０")) {
            expect(3000, solution.parsePort(text, 3000));
        }
        expect(5173, solution.parsePort("invalid", 5173));
    }
}
