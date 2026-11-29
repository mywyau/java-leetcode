class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().containsDuplicate(ints(8, -1, 8)));
        expect(false, new Solution().containsDuplicate(ints(2, 7, 3)));
    }
}
