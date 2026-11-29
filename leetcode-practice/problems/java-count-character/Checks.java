class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(3, solution.countCharacter("banana", 'a'));
        expect(1, solution.countCharacter("Aa", 'A'));
        expect(0, solution.countCharacter("desk", 'z'));
        expect(0, solution.countCharacter("", 'a'));
    }
}
