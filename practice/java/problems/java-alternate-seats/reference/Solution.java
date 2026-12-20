class Solution {
    public int sumAlternateSeats(int[] points) {
        int total = 0;
        for (int index = 0; index < points.length; index += 2) {
            total += points[index];
        }
        return total;
    }
}
