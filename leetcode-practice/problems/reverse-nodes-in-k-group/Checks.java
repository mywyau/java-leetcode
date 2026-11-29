class Checks extends ModelChecks {
    public static void main(String[] args) {
        ListNode head = chain(2, 4, 6, 8, 9);
        ListNode second = head.next;
        ListNode result = new Solution().reverseKGroup(head, 2);
        expect(true, result == second);
        expect(ints(4, 2, 8, 6, 9), values(result));
        expect(ints(1), values(new Solution().reverseKGroup(chain(1), 1)));
    }
}
