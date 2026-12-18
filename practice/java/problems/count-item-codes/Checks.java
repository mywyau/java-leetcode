import java.util.Map;

class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(Map.of("pen", 2, "pad", 1), solution.countCodes(strings("pen", "pad", "pen")));
        expect(Map.of("a", 1, "A", 2), solution.countCodes(strings("A", "a", "A")));
        expect(Map.of(), solution.countCodes(strings()));
    }
}
