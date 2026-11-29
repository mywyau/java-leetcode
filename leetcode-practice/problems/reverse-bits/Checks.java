class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(0x40000000, new Solution().reverseBits(2));
        expect(1, new Solution().reverseBits(0x80000000));
    }
}
