export class ListNode {
  constructor(public val = 0, public next: ListNode | null = null) {}
}

export class TreeNode {
  constructor(public val = 0, public left: TreeNode | null = null, public right: TreeNode | null = null) {}
}

export class GraphNode {
  constructor(public val = 0, public neighbors: GraphNode[] = []) {}
}

export class RandomNode {
  constructor(public val = 0, public next: RandomNode | null = null, public random: RandomNode | null = null) {}
}
