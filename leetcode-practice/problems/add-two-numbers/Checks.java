class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(ints(0, 0, 1), values(new Solution().addTwoNumbers(chain(9, 9), chain(1))));
        expect(ints(0), values(new Solution().addTwoNumbers(chain(0), chain(0))));
    }
}
