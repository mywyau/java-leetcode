class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(list(list(3), list(4, 2), list(5)),
                new Solution().levelOrder(tree(3, tree(4, null, tree(5)), tree(2))));
        expect(list(), new Solution().levelOrder(null));
    }
}
