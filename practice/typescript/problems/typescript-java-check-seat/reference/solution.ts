export function isAvailable(seats: string[][], row: number, column: number): boolean {
  if (row < 0 || row >= seats.length) {
    return false;
  }
  const selectedRow = seats[row];
  return column >= 0 && column < selectedRow.length && selectedRow[column] === "O";
}
