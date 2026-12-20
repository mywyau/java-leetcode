class Solution {
    public boolean isAvailable(char[][] seats, int row, int column) {
        if (row < 0 || row >= seats.length) {
            return false;
        }
        char[] selectedRow = seats[row];
        return column >= 0 && column < selectedRow.length && selectedRow[column] == 'O';
    }
}
