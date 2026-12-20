package exercise

func totalTickets(dailySales []int) int64 {
	var total int64
	for _, sale := range dailySales {
		total += int64(sale)
	}
	return total
}
