class Checks extends PracticeChecks {
    public static void main(String[] args) {
        int[] nums = ints(3, 1, 3, 4, 2);
        expect(3, new Solution().findDuplicate(nums));
        expect(ints(3, 1, 3, 4, 2), nums);
        expect(1, new Solution().findDuplicate(ints(1, 1)));
    }
}
