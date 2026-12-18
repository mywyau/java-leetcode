class ReadingProgress:
    def __init__(self, page_count: int):
        if page_count < 1:
            raise ValueError("A book must have at least one page")
        self._page_count = page_count
        self._current_page = 1

    def current_page(self) -> int:
        return self._current_page

    def go_to_page(self, page: int) -> None:
        if not 1 <= page <= self._page_count:
            raise ValueError(f"Page is outside the book: {page}")
        self._current_page = page


class ChapterProgress(ReadingProgress):
    def __init__(self, page_count: int, chapter_starts: list[int]):
        super().__init__(page_count)
        self._chapter_starts = tuple(chapter_starts)

    def go_to_page(self, page: int) -> None:
        if page not in self._chapter_starts:
            raise ValueError("Only chapter starts can be opened")
        super().go_to_page(page)

    def go_to_chapter(self, chapter_number: int) -> None:
        if not 1 <= chapter_number <= len(self._chapter_starts):
            raise ValueError(f"Chapter is outside the book: {chapter_number}")
        self.go_to_page(self._chapter_starts[chapter_number - 1])


class Bookmark:
    def __init__(self, page: int):
        self._page = page

    def open(self, progress: ReadingProgress) -> None:
        progress.go_to_page(self._page)
