class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(ints(2, 3), values(new Solution().removeNthFromEnd(chain(1, 2, 3), 3)));
        expect(ints(1, 3), values(new Solution().removeNthFromEnd(chain(1, 2, 3), 2)));
    }
}
