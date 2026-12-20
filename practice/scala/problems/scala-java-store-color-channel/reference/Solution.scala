class Solution {
  def encodeChannel(channel: Short): Byte = channel.toByte

  def decodeChannel(encoded: Byte): Short = (encoded & 0xff).toShort
}
