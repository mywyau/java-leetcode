class Solution {
    public long totalTickets(int[] dailySales) {
        long total = 0;
        for (int sales : dailySales) {
            total += sales;
        }
        return total;
    }
}
