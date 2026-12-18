from unittest import TestCase
from unittest.mock import Mock, call

from solution import read_report


class Checks(TestCase):
    def test_success_returns_text_and_closes_once(self):
        report = Mock()
        report.read.return_value = "daily report"
        self.assertEqual(read_report(report), "daily report")
        self.assertEqual(report.mock_calls, [call.read(), call.close()])

    def test_failure_propagates_after_closing(self):
        report = Mock()
        failure = RuntimeError("Read failed")
        report.read.side_effect = failure
        with self.assertRaises(RuntimeError) as caught:
            read_report(report)
        self.assertIs(caught.exception, failure)
        self.assertEqual(report.mock_calls, [call.read(), call.close()])
