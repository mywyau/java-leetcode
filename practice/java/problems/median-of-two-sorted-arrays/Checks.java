class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(2.5, new Solution().findMedianSortedArrays(ints(1, 4), ints(2, 3)));
        expect(7.0, new Solution().findMedianSortedArrays(ints(), ints(7)));
    }
}
