from models import TreeNode


class Codec:
    def serialize(self, root: TreeNode | None) -> str:
        tokens = []
        pending = [root]
        while pending:
            node = pending.pop()
            if node is None:
                tokens.append("#")
            else:
                tokens.append(str(node.val))
                pending.extend((node.right, node.left))
        return ",".join(tokens)

    def deserialize(self, data: str) -> TreeNode | None:
        tokens = iter(data.split(","))

        def build():
            token = next(tokens)
            if token == "#":
                return None
            return TreeNode(int(token), build(), build())

        return build()
