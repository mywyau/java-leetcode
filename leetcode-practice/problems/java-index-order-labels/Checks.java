import java.util.Map;

class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(Map.of(), solution.indexLabels(ints(), strings()));
        expect(Map.of(3, "Packed"), solution.indexLabels(ints(3), strings("Packed")));
        expect(Map.of(17, "Ready", 42, "Packed"),
                solution.indexLabels(ints(42, 17, 42), strings("Draft", "Ready", "Packed")));

        Map<Integer, String> labels = solution.indexLabels(ints(4, 8), strings("Ready", "Ready"));
        expect("Ready", labels.get(4));
        expect("Ready", labels.get(8));
        expect(false, labels.containsKey(5));
    }
}
