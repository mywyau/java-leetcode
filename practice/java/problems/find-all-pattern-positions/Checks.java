class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Overlapping matches.
        expect(ints(0, 2), solution.patternPositions("ababa", "aba"));

        // Overlaps of the same character.
        expect(ints(0, 1, 2), solution.patternPositions("aaaaa", "aaa"));

        // Reuse a partial match.
        expect(ints(2), solution.patternPositions("abababc", "ababc"));

        // Whole text matches.
        expect(ints(0), solution.patternPositions("fox", "fox"));

        // Pattern longer than text.
        expect(ints(), solution.patternPositions("ab", "abc"));

        // No matches.
        expect(ints(), solution.patternPositions("abab", "baa"));

        // Empty pattern.
        expect(ints(), solution.patternPositions("abc", ""));

        // Empty text.
        expect(ints(), solution.patternPositions("", "a"));
    }
}
