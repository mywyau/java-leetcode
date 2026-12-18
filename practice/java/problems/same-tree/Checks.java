class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(false, new Solution().isSameTree(tree(1, tree(2), null), tree(1, null, tree(2))));
        expect(true, new Solution().isSameTree(tree(3), tree(3)));
    }
}
