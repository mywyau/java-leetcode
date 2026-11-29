class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(list(1, 3, 4), new Solution().rightSideView(tree(1, tree(2, tree(4), null), tree(3))));
        expect(list(), new Solution().rightSideView(null));
    }
}
