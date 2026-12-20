package exercise

func levelOrder(root *TreeNode) [][]int {
	levels := [][]int{}
	if root == nil {
		return levels
	}
	current := []*TreeNode{root}
	for len(current) > 0 {
		values := make([]int, 0, len(current))
		var next []*TreeNode
		for _, node := range current {
			values = append(values, node.Val)
			if node.Left != nil {
				next = append(next, node.Left)
			}
			if node.Right != nil {
				next = append(next, node.Right)
			}
		}
		levels = append(levels, values)
		current = next
	}
	return levels
}
