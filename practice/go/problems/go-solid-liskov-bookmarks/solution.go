package exercise

import "fmt"

type PageNavigator interface {
	GoToPage(page int) error
}

type ReadingProgress struct {
	pageCount int
	page      int
}

func NewReadingProgress(pageCount int) *ReadingProgress {
	return &ReadingProgress{pageCount: pageCount, page: 1}
}

func (reading *ReadingProgress) CurrentPage() int { return reading.page }

func (reading *ReadingProgress) GoToPage(page int) error {
	if page < 1 || page > reading.pageCount {
		return fmt.Errorf("page %d is outside the book", page)
	}
	reading.page = page
	return nil
}

type ChapterProgress struct {
	*ReadingProgress
	starts []int
}

func NewChapterProgress(pageCount int, chapterStarts []int) *ChapterProgress {
	return &ChapterProgress{ReadingProgress: NewReadingProgress(pageCount), starts: append([]int(nil), chapterStarts...)}
}

func (chapters *ChapterProgress) GoToPage(page int) error {
	for _, start := range chapters.starts {
		if page == start {
			return chapters.ReadingProgress.GoToPage(page)
		}
	}
	return fmt.Errorf("page %d is not a chapter start", page)
}

func (chapters *ChapterProgress) GoToChapter(chapter int) error {
	if chapter < 1 || chapter > len(chapters.starts) {
		return fmt.Errorf("chapter %d is outside the book", chapter)
	}
	return chapters.GoToPage(chapters.starts[chapter-1])
}

type Bookmark struct{ Page int }

func (bookmark Bookmark) Open(progress PageNavigator) error {
	return progress.GoToPage(bookmark.Page)
}
