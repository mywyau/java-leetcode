export interface ReportReader {
  read(): string;
  close(): void;
}

export function readReport(report: ReportReader): string {
  throw new Error("Write your solution here");
}
