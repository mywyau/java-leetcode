class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        int[] calls = {0};
        expect("Ari", solution.displayName(id -> {
            calls[0]++;
            expect("ari-42", id);
            return "Ari";
        }, "ari-42"));
        expect(1, calls[0]);

        expect("Guest", solution.displayName(id -> {
            calls[0]++;
            throw new ProfileNotFoundException(id);
        }, "missing"));
        expect(2, calls[0]);

        IllegalStateException offline = new IllegalStateException("Store is offline");
        try {
            solution.displayName(id -> { throw offline; }, "ari-42");
            throw new AssertionError("Expected the store failure to propagate");
        } catch (IllegalStateException actual) {
            if (actual != offline) throw new AssertionError("Expected the original store failure");
        }
    }
}
