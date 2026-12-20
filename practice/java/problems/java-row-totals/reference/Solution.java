class Solution {
    public int[] rowTotals(int[][] rows) {
        int[] totals = new int[rows.length];
        for (int row = 0; row < rows.length; row++) {
            for (int value : rows[row]) {
                totals[row] += value;
            }
        }
        return totals;
    }
}
