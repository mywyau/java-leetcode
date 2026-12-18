class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect((byte) 0, solution.encodeChannel((short) 0));
        expect((byte) 100, solution.encodeChannel((short) 100));
        expect((byte) 127, solution.encodeChannel((short) 127));
        expect((byte) -128, solution.encodeChannel((short) 128));
        expect((byte) -1, solution.encodeChannel((short) 255));
        expect((short) 0, solution.decodeChannel((byte) 0));
        expect((short) 127, solution.decodeChannel((byte) 127));
        expect((short) 128, solution.decodeChannel((byte) -128));
        expect((short) 255, solution.decodeChannel((byte) -1));

        for (short channel = 0; channel <= 255; channel++) {
            expect(channel, solution.decodeChannel(solution.encodeChannel(channel)));
        }
    }
}
