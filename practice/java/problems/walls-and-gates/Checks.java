class Checks extends PracticeChecks {
    public static void main(String[] args) {
        int inf = Integer.MAX_VALUE;
        int[][] rooms = matrix(ints(0, inf, -1, inf), ints(inf, inf, -1, inf));
        new Solution().wallsAndGates(rooms);
        expect(matrix(ints(0, 1, -1, inf), ints(1, 2, -1, inf)), rooms);
    }
}
