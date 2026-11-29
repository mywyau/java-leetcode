class Checks extends ModelChecks {
    public static void main(String[] args) {
        expect(ints(8, 4, 1), values(new Solution().reverseList(chain(1, 4, 8))));
        expect(null, new Solution().reverseList(null));
    }
}
