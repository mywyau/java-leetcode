class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(ints(-1, 1, 2, 5),
                values(new Solution().mergeKLists(new ListNode[] { chain(1, 5), null, chain(-1, 2) })));
        expect(null, new Solution().mergeKLists(new ListNode[0]));
    }
}
