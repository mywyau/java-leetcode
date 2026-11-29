class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(false, new Solution().isValidBST(tree(5, tree(2, null, tree(7)), tree(8))));
        expect(true, new Solution().isValidBST(tree(0, tree(Integer.MIN_VALUE), tree(Integer.MAX_VALUE))));
    }
}
