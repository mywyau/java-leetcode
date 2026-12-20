export class Solution {
  encodeChannel(channel: number): number {
    return channel < 128 ? channel : channel - 256;
  }

  decodeChannel(encoded: number): number {
    return encoded & 0xff;
  }
}
