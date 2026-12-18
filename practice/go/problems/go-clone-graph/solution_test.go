package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	x := &GraphNode{Val: 1}
	y := &GraphNode{Val: 2}
	x.Neighbors = append(x.Neighbors, y)
	y.Neighbors = append(y.Neighbors, x)
	c := cloneGraph(x)
	expect(t, true, c != x)
	expect(t, 1, c.Val)
	expect(t, 1, len(c.Neighbors))
	d := c.Neighbors[0]
	expect(t, true, d != y)
	expect(t, 2, d.Val)
	expect(t, []*GraphNode{c}, d.Neighbors)
	expect(t, nil, cloneGraph(nil))
}
