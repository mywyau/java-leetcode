class Checks extends PracticeChecks {
    public static void main(String[] args) {
        WordDictionary words = new WordDictionary();
        words.addWord("map");
        words.addWord("mop");
        expect(true, words.search("m.p"));
        expect(false, words.search("m..p"));
        expect(false, words.search("mat"));
    }
}
