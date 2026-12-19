def has_valid_nesting(tokens: list[str]) -> bool:
    opened = []
    for token in tokens:
        if token.startswith("</"):
            if not opened or opened.pop() != token[2:-1]:
                return False
        else:
            opened.append(token[1:-1])
    return not opened
