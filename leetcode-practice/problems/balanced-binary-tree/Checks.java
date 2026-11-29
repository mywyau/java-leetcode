class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(false, new Solution().isBalanced(tree(1, null, tree(2, null, tree(3)))));
        expect(true, new Solution().isBalanced(tree(1, tree(2), tree(3))));
    }
}
