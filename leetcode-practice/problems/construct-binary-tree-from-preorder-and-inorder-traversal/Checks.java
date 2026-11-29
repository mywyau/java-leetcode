class Checks extends ModelChecks {
    public static void main(String[] args) {
        treeEq(tree(4, tree(1), tree(8, tree(6), null)),
                new Solution().buildTree(ints(4, 1, 8, 6), ints(1, 4, 6, 8)));
        treeEq(tree(0), new Solution().buildTree(ints(0), ints(0)));
    }
}
