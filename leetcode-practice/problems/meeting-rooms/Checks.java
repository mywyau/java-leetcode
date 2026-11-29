class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(true, new Solution().canAttendMeetings(matrix(ints(5, 7), ints(1, 5))));
        expect(false, new Solution().canAttendMeetings(matrix(ints(1, 8), ints(3, 4))));
    }
}
