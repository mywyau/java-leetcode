class Checks extends ModelChecks {
    public static void main(String[] args) {
        ListNode head = chain(1, 2, 3, 4, 5);
        ListNode last = head.next.next.next.next;
        new Solution().reorderList(head);
        expect(ints(1, 5, 2, 4, 3), values(head));
        expect(true, head.next == last);
        head = chain(1, 2);
        new Solution().reorderList(head);
        expect(ints(1, 2), values(head));
    }
}
