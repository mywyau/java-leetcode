import java.util.Map;

class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(Map.of('a', 2, 'b', 1, 'A', 1), solution.frequencies("aabA"));
        expect(Map.of(), solution.frequencies(""));
        expect(Map.of('z', 4), solution.frequencies("zzzz"));
    }
}
