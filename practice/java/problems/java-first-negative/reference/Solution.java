class Solution {
    public int firstNegative(int[] values) {
        for (int index = 0; index < values.length; index++) {
            if (values[index] < 0) {
                return index;
            }
        }
        return -1;
    }
}
