package exercise

type Counter struct {
	total int
}

func NewCounter(start int) *Counter {
	return &Counter{total: start}
}

func (counter *Counter) Add(change int) {
	counter.total += change
}

func (counter *Counter) Value() int {
	return counter.total
}
