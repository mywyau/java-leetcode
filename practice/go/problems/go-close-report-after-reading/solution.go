package exercise

type ReportReader interface {
	Read() (string, error)
	Close() error
}

func readReport(report ReportReader) (string, error) {
	panic("Write your solution here")
}
