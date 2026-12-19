from models import GraphNode as Node


class Solution:
    def clone_graph(self, node: Node | None) -> Node | None:
        if node is None:
            return None
        copies = {node: Node(node.val)}
        pending = [node]
        while pending:
            original = pending.pop()
            for neighbor in original.neighbors:
                if neighbor not in copies:
                    copies[neighbor] = Node(neighbor.val)
                    pending.append(neighbor)
                copies[original].neighbors.append(copies[neighbor])
        return copies[node]
