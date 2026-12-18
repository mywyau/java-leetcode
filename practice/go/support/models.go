package exercise

type ListNode struct {
	Val  int
	Next *ListNode
}

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

type GraphNode struct {
	Val       int
	Neighbors []*GraphNode
}

type RandomNode struct {
	Val    int
	Next   *RandomNode
	Random *RandomNode
}
