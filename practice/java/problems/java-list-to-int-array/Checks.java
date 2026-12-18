class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        expect(ints(), solution.toArray(list()));
        expect(ints(0), solution.toArray(list(0)));
        expect(ints(4, -2, 4), solution.toArray(list(4, -2, 4)));
        var numbers = list(Integer.MIN_VALUE, 8, Integer.MAX_VALUE);
        int[] result = solution.toArray(numbers);
        expect(ints(Integer.MIN_VALUE, 8, Integer.MAX_VALUE), result);
        result[1] = 0;
        expect(list(Integer.MIN_VALUE, 8, Integer.MAX_VALUE), numbers);
    }
}
