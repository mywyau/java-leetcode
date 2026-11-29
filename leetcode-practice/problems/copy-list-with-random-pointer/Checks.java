class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Node first = new Node(4);
        first.next = new Node(8);
        first.random = first.next;
        first.next.random = first.next;
        Node copy = new Solution().copyRandomList(first);
        expect(true, copy != first && copy.next != first.next);
        expect(4, copy.val);
        expect(8, copy.next.val);
        expect(true, copy.random == copy.next && copy.next.random == copy.next);
        expect(null, copy.next.next);
        expect(null, new Solution().copyRandomList(null));
    }
}
