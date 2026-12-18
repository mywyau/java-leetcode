class Checks extends PracticeChecks {
    public static void main(String[] args) {
        int[][] flights = matrix(ints(0, 1, 2), ints(1, 2, 2), ints(0, 2, 9));
        expect(9, new Solution().findCheapestPrice(3, flights, 0, 2, 0));
        expect(4, new Solution().findCheapestPrice(3, flights, 0, 2, 1));
        expect(-1, new Solution().findCheapestPrice(3, flights, 2, 0, 2));
    }
}
