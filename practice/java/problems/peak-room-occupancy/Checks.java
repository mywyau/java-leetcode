class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Departures and arrivals coincide.
        expect(3, solution.peakOccupancy(matrix(ints(0, 4), ints(1, 3), ints(3, 6), ints(3, 5))));

        // No overlap at a shared endpoint.
        expect(1, solution.peakOccupancy(matrix(ints(2, 4), ints(-1, 2), ints(2, 2))));

        // Three identical visits.
        expect(3, solution.peakOccupancy(matrix(ints(1, 2), ints(1, 2), ints(1, 2))));

        // No visits.
        expect(0, solution.peakOccupancy(matrix()));

        // Zero-length visits only.
        expect(0, solution.peakOccupancy(matrix(ints(0, 0), ints(10, 10))));
    }
}
