class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        RecordingReader readable = new RecordingReader(null);
        expect("daily report", solution.readReport(readable));
        expect("read close", readable.calls.toString());

        IllegalStateException failure = new IllegalStateException("Read failed");
        RecordingReader broken = new RecordingReader(failure);
        try {
            solution.readReport(broken);
            throw new AssertionError("Expected the read error to propagate");
        } catch (IllegalStateException actual) {
            if (actual != failure) throw new AssertionError("Expected the original read error");
        }
        expect("read close", broken.calls.toString());
    }

    private static class RecordingReader implements ReportReader {
        private final RuntimeException failure;
        private final StringBuilder calls = new StringBuilder();

        RecordingReader(RuntimeException failure) {
            this.failure = failure;
        }

        public String read() {
            calls.append("read");
            if (failure != null) throw failure;
            return "daily report";
        }

        public void close() {
            calls.append(" close");
        }
    }
}
