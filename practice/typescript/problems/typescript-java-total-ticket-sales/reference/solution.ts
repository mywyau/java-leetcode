export function totalTickets(dailySales: number[]): number {
  return dailySales.reduce((total, sale) => total + sale, 0);
}
