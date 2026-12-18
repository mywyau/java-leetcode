class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(true, solution.hasValidNesting(strings("<a>", "<b>", "</b>", "</a>", "<a>", "</a>")));
        expect(true, solution.hasValidNesting(strings("<note>", "<note>", "</note>", "</note>")));
        expect(true, solution.hasValidNesting(strings()));
        expect(false, solution.hasValidNesting(strings("<a>", "<b>", "</a>", "</b>")));
        expect(false, solution.hasValidNesting(strings("</a>")));
        expect(false, solution.hasValidNesting(strings("<a>")));
    }
}
