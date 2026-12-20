class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Duplicates and zero mask.
        expect(ints(1, 2, 4, 4, 7, 2),
            solution.countCompatibleProfiles(ints(0, 1, 3, 3, 4, 5, 8), ints(0, 1, 3, 5, 15, 8)));

        // Sixteenth bit and repeated query.
        expect(ints(2, 5, 2, 5),
            solution.countCompatibleProfiles(ints(0, 32768, 32769, 1, 1), ints(32768, 32769, 32768, 65535)));

        // No profiles.
        expect(ints(0, 0, 0), solution.countCompatibleProfiles(ints(), ints(0, 1, 4)));

        // Absent required interests.
        expect(ints(0, 0), solution.countCompatibleProfiles(ints(2, 6), ints(4, 0)));

        // No queries.
        expect(ints(), solution.countCompatibleProfiles(ints(1, 2), ints()));
    }
}
