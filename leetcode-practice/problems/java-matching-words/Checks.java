class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(true, solution.sameWord(new String("map"), new String("map")));
        expect(false, solution.sameWord("map", "Map"));
        expect(false, solution.sameWord("map", "map "));
        expect(true, solution.sameWord("", ""));
    }
}
