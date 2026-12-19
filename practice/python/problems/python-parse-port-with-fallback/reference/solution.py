def parse_port(text: str, fallback: int) -> int:
    digits = text.strip(" \t\r\n\v\f")
    if not digits.isascii() or not digits.isdigit():
        return fallback
    try:
        port = int(digits.lstrip("0") or "0")
    except ValueError:
        return fallback
    return port if 1 <= port <= 65535 else fallback
