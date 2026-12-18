from unittest import TestCase

from solution import parse_port


class Checks(TestCase):
    def test_parses_valid_ports(self):
        cases = [("  8080 ", 8080), ("00443", 443), ("65535", 65535), ("1", 1), ("\t42\n", 42)]
        for text, expected in cases:
            with self.subTest(text=text):
                self.assertEqual(parse_port(text, 3000), expected)

    def test_invalid_inputs_use_the_supplied_fallback(self):
        invalid = ["", "  ", "oops", "0", "65536", "9999999999999999999", "-1", "+80", "1_000", "8.5", "８０"]
        for text in invalid:
            with self.subTest(text=text):
                self.assertEqual(parse_port(text, 3000), 3000)
        self.assertEqual(parse_port("invalid", 5173), 5173)
