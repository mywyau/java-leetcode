package exercise

import "context"

func publish(ctx context.Context, values []int, out chan<- int) error {
	defer close(out)
	for _, value := range values {
		select {
		case out <- value:
		case <-ctx.Done():
			return ctx.Err()
		}
	}
	return nil
}
