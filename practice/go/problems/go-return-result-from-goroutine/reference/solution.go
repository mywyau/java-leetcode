package exercise

func runAsync(work func() int) <-chan int {
	result := make(chan int, 1)
	go func() {
		defer close(result)
		result <- work()
	}()
	return result
}
