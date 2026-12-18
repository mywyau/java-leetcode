interface ReportReader extends AutoCloseable {
    String read();

    @Override
    void close();
}

class Solution {
    public String readReport(ReportReader report) {
        throw new UnsupportedOperationException("Write your solution here");
    }
}
