class Solution:
    def encode_channel(self, channel: int) -> int:
        return channel if channel < 128 else channel - 256

    def decode_channel(self, encoded: int) -> int:
        return encoded & 0xFF
