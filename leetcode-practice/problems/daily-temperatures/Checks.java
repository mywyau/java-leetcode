class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(ints(2, 1, 0, 0), new Solution().dailyTemperatures(ints(30, 30, 35, 20)));
        expect(ints(0), new Solution().dailyTemperatures(ints(50)));
    }
}
