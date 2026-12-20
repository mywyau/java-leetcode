package exercise

type ReportReader interface {
	Read() (string, error)
	Close() error
}

func readReport(report ReportReader) (string, error) {
	defer report.Close()
	return report.Read()
}
