class Solution:
    def apply_edits(self, commands: list[str]) -> str:
        letters = []
        for command in commands:
            if command == "undo":
                if letters:
                    letters.pop()
            else:
                letters.append(command)
        return "".join(letters)
