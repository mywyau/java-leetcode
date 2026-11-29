class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(1, new Solution().canCompleteCircuit(ints(1, 4, 2), ints(3, 2, 2)));
        expect(-1, new Solution().canCompleteCircuit(ints(1, 1), ints(2, 1)));
    }
}
