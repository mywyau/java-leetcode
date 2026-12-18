class Checks extends ModelChecks {
    public static void main(String[] args) {
        treeEq(tree(3, tree(5), tree(1, null, tree(2))),
                new Solution().invertTree(tree(3, tree(1, tree(2), null), tree(5))));
        expect(null, new Solution().invertTree(null));
    }
}
