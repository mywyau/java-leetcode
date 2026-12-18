class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(2, new Solution().lastStoneWeight(ints(7, 4, 1)));
        expect(0, new Solution().lastStoneWeight(ints(3, 3)));
    }
}
