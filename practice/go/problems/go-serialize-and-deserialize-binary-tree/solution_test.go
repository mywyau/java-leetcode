package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	encoder, decoder := &Codec{}, &Codec{}
	root := tree(-3, nil, tree(2, leaf(2), nil))
	treeEq(t, root, decoder.Deserialize(encoder.Serialize(root)))
	treeEq(t, nil, decoder.Deserialize(encoder.Serialize(nil)))
}
