class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(true, new Solution().isSubtree(tree(2, tree(4), tree(5)), tree(4)));
        expect(false, new Solution().isSubtree(tree(2, tree(4, tree(1), null), null), tree(4)));
    }
}
