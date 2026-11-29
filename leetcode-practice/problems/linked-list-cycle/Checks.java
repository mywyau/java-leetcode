class Checks extends ModelChecks {
    public static void main(String[] args) {
        ListNode head = chain(4, 4, 2);
        expect(false, new Solution().hasCycle(head));
        head.next.next.next = head.next;
        expect(true, new Solution().hasCycle(head));
        expect(false, new Solution().hasCycle(null));
    }
}
