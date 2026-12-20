package exercise

func climbStairs(n int) int {
	previous, current := 1, 1
	for steps := 2; steps <= n; steps++ {
		previous, current = current, previous+current
	}
	return current
}
