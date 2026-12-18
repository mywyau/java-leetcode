from unittest import TestCase

from solution import Solution


class Checks(TestCase):
    def test_converts_between_unsigned_and_signed_values(self):
        solution = Solution()
        for channel in range(256):
            with self.subTest(channel=channel):
                encoded = channel if channel < 128 else channel - 256
                self.assertEqual(solution.encode_channel(channel), encoded)
                self.assertEqual(solution.decode_channel(encoded), channel)
