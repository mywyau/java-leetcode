interface ReportReader extends AutoCloseable {
    String read();

    @Override
    void close();
}

class Solution {
    public String readReport(ReportReader report) {
        try (report) {
            return report.read();
        }
    }
}
