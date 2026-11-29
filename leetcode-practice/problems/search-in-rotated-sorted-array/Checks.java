class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().search(ints(6, 8, 1, 3, 4), 3));
        expect(-1, new Solution().search(ints(6, 8, 1, 3, 4), 2));
    }
}
