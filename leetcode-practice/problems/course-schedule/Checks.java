class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().canFinish(3, matrix(ints(2, 1), ints(1, 0))));
        expect(false, new Solution().canFinish(2, matrix(ints(0, 1), ints(1, 0))));
    }
}
