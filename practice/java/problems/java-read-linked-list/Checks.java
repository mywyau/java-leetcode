class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        ListNode tail = new ListNode(4);
        ListNode middle = new ListNode(7, tail);
        ListNode head = new ListNode(4, middle);
        expect(list(4, 7, 4), solution.readValues(head));
        expect(true, head.next == middle && middle.next == tail && tail.next == null);
        expect(list(), solution.readValues(null));
        expect(list(-2), solution.readValues(new ListNode(-2)));
    }
}
