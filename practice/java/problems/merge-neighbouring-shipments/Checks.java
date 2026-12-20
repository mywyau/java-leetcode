class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();

        // Best split is in the middle.
        expect(29, solution.minimumMergeCost(ints(4, 3, 2, 6)));

        // Equal weights.
        expect(8, solution.minimumMergeCost(ints(1, 1, 1, 1)));

        // Cheap shipment between two heavy ones.
        expect(32, solution.minimumMergeCost(ints(10, 1, 10)));

        // Two shipments.
        expect(10, solution.minimumMergeCost(ints(3, 7)));

        // One shipment.
        expect(0, solution.minimumMergeCost(ints(9)));

        // No shipments.
        expect(0, solution.minimumMergeCost(ints()));
    }
}
