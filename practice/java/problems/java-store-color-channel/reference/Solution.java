class Solution {
    public byte encodeChannel(short channel) {
        return (byte) channel;
    }

    public short decodeChannel(byte encoded) {
        return (short) (encoded & 0xFF);
    }
}
