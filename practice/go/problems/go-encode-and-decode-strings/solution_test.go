package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	encoder, decoder := &Codec{}, &Codec{}
	words := []string{"", "3#a", "#", ""}
	expect(t, words, decoder.Decode(encoder.Encode(words)))
	expect(t, []string{}, decoder.Decode(encoder.Encode([]string{})))
}
