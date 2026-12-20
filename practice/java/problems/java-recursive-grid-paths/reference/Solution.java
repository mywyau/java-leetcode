class Solution {
    public int countPaths(int rows, int columns) {
        if (rows == 1 || columns == 1) {
            return 1;
        }
        return countPaths(rows - 1, columns) + countPaths(rows, columns - 1);
    }
}
