package exercise

import (
	"errors"
	"testing"
)

type recordingReport struct {
	calls     []string
	readError error
}

func (report *recordingReport) Read() (string, error) {
	report.calls = append(report.calls, "read")
	if report.readError != nil {
		return "", report.readError
	}
	return "daily report", nil
}

func (report *recordingReport) Close() error {
	report.calls = append(report.calls, "close")
	return nil
}

func TestReadReportClosesOnSuccess(t *testing.T) {
	report := &recordingReport{}
	text, err := readReport(report)
	expect(t, "daily report", text)
	expect(t, nil, err)
	expect(t, []string{"read", "close"}, report.calls)
}

func TestReadReportClosesOnFailure(t *testing.T) {
	readError := errors.New("read failed")
	report := &recordingReport{readError: readError}
	_, err := readReport(report)
	if err != readError {
		t.Fatalf("expected the original read error, got %v", err)
	}
	expect(t, []string{"read", "close"}, report.calls)
}
