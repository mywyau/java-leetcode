class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(3, new Solution().diameterOfBinaryTree(tree(1, tree(2, tree(3), null), tree(4))));
        expect(0, new Solution().diameterOfBinaryTree(tree(1)));
    }
}
