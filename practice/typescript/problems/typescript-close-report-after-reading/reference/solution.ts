export interface ReportReader {
  read(): string;
  close(): void;
}

export function readReport(report: ReportReader): string {
  try {
    return report.read();
  } finally {
    report.close();
  }
}
