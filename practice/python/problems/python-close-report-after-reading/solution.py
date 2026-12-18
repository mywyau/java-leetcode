from typing import Protocol


class ReportReader(Protocol):
    def read(self) -> str: ...
    def close(self) -> None: ...


def read_report(report: ReportReader) -> str:
    raise NotImplementedError
