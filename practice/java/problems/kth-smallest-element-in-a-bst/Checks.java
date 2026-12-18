class Checks extends ModelChecks {
    public static void main(String[] args) {
        TreeNode root = tree(5, tree(2, null, tree(3)), tree(7));
        expect(3, new Solution().kthSmallest(root, 2));
        expect(5, new Solution().kthSmallest(root, 3));
    }
}
