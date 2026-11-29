class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(7, new Solution().trap(ints(3, 0, 2, 0, 4)));
        expect(0, new Solution().trap(ints(1, 2, 3)));
    }
}
