class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(3, new Solution().goodNodes(tree(3, tree(2, tree(3), null), tree(4))));
        expect(1, new Solution().goodNodes(tree(-2)));
    }
}
