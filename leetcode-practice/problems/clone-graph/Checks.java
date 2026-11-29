class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Node x = new Node(1);
        Node y = new Node(2);
        x.neighbors.add(y);
        y.neighbors.add(x);
        Node c = new Solution().cloneGraph(x);
        expect(true, c != x);
        expect(1, c.val);
        expect(1, c.neighbors.size());
        Node d = c.neighbors.get(0);
        expect(true, d != y);
        expect(2, d.val);
        expect(list(c), d.neighbors);
        expect(null, new Solution().cloneGraph(null));
    }
}
