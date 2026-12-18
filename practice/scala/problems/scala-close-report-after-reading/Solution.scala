trait ReportReader extends AutoCloseable {
  def read(): String
  def close(): Unit
}

class Solution {
  def readReport(report: ReportReader): String = ???
}
