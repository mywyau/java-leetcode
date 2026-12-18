class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(2, new Solution().minMeetingRooms(matrix(ints(1, 5), ints(2, 4), ints(5, 8))));
        expect(1, new Solution().minMeetingRooms(matrix(ints(1, 2), ints(2, 3))));
    }
}
