class Checks extends ModelChecks {
    public static void main(String[] args) {
        Codec codec = new Codec();
        TreeNode root = tree(-3, null, tree(2, tree(2), null));
        treeEq(root, new Codec().deserialize(codec.serialize(root)));
        treeEq(null, new Codec().deserialize(codec.serialize(null)));
    }
}
