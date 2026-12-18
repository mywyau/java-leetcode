class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(ints(1, 2, 2, 3), values(new Solution().mergeTwoLists(chain(2, 3), chain(1, 2))));
        expect(ints(4), values(new Solution().mergeTwoLists(null, chain(4))));
    }
}
