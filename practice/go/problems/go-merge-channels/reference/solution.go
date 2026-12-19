package exercise

func merge(left, right <-chan int) <-chan int {
	result := make(chan int)
	go func() {
		defer close(result)
		for left != nil || right != nil {
			select {
			case value, open := <-left:
				if !open {
					left = nil
					continue
				}
				result <- value
			case value, open := <-right:
				if !open {
					right = nil
					continue
				}
				result <- value
			}
		}
	}()
	return result
}
