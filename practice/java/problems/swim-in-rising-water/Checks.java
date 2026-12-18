class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(3, new Solution().swimInWater(matrix(ints(0, 2), ints(1, 3))));
        expect(0, new Solution().swimInWater(matrix(ints(0))));
    }
}
