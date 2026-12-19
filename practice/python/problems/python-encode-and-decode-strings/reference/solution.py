class Codec:
    def encode(self, strs: list[str]) -> str:
        return "".join(f"{len(word)}:{word}" for word in strs)

    def decode(self, s: str) -> list[str]:
        words = []
        index = 0
        while index < len(s):
            separator = s.index(":", index)
            start = separator + 1
            end = start + int(s[index:separator])
            words.append(s[start:end])
            index = end
        return words
