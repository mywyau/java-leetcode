class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Trie trie = new Trie();
        trie.insert("train");
        expect(true, trie.startsWith("tra"));
        expect(false, trie.search("tra"));
        expect(true, trie.search("train"));
        expect(false, trie.startsWith("tree"));
    }
}
