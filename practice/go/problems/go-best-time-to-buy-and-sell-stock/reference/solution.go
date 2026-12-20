package exercise

import "math"

func maxProfit(prices []int) int {
	lowest := math.MaxInt
	best := 0
	for _, price := range prices {
		lowest = min(lowest, price)
		best = max(best, price-lowest)
	}
	return best
}
