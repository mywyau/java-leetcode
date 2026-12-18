class ModelChecks extends PracticeChecks {
    static TreeNode tree(int value) {
        return new TreeNode(value);
    }

    static TreeNode tree(int value, TreeNode left, TreeNode right) {
        return new TreeNode(value, left, right);
    }

    static void treeEq(TreeNode expected, TreeNode actual) {
        if (expected == null || actual == null) {
            expect(expected, actual);
            return;
        }
        expect(expected.val, actual.val);
        treeEq(expected.left, actual.left);
        treeEq(expected.right, actual.right);
    }
}
