class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(3, new Solution().maxDepth(tree(1, null, tree(2, tree(3), null))));
        expect(0, new Solution().maxDepth(null));
    }
}
