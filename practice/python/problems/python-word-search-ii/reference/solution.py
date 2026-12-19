class Solution:
    def find_words(self, board: list[list[str]], words: list[str]) -> list[str]:
        if not board or not board[0]:
            return []
        root = {}
        for word in words:
            node = root
            for character in word:
                node = node.setdefault(character, {})
            node[None] = word

        rows, columns = len(board), len(board[0])
        found = []

        def visit(row, column, parent):
            if not (0 <= row < rows and 0 <= column < columns):
                return
            character = board[row][column]
            node = parent.get(character)
            if node is None:
                return

            word = node.pop(None, None)
            if word is not None:
                found.append(word)
            board[row][column] = ""
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                visit(row + dr, column + dc, node)
            board[row][column] = character

            if not node:
                del parent[character]

        for row in range(rows):
            for column in range(columns):
                visit(row, column, root)
        return found
