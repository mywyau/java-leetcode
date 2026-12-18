package exercise

import "testing"

func TestColourChannelRoundTrip(t *testing.T) {
	for value := 0; value < 256; value++ {
		unsigned := uint8(value)
		signed := int8(value)
		expect(t, signed, encodeChannel(unsigned))
		expect(t, unsigned, decodeChannel(signed))
	}
}
