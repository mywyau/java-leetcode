class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(9, new Solution().maxPathSum(tree(-8, tree(3, tree(2), tree(4)), tree(1))));
        expect(-3, new Solution().maxPathSum(tree(-3)));
    }
}
