package exercise

import "testing"

func TestBookmarksHaveTheSameContract(t *testing.T) {
	type progress interface {
		PageNavigator
		CurrentPage() int
	}
	for _, reading := range []progress{NewReadingProgress(30), NewChapterProgress(30, []int{1, 11, 21})} {
		for _, page := range []int{16, 30, 1} {
			if err := (Bookmark{Page: page}).Open(reading); err != nil {
				t.Fatalf("%T could not open a bookmark on page %d: %v", reading, page, err)
			}
			expect(t, page, reading.CurrentPage())
		}
		for _, page := range []int{0, 31} {
			if err := (Bookmark{Page: page}).Open(reading); err == nil {
				t.Fatalf("%T accepted invalid page %d", reading, page)
			}
			expect(t, 1, reading.CurrentPage())
		}
	}
}

func TestChapterNavigation(t *testing.T) {
	reading := NewChapterProgress(30, []int{1, 11, 21})
	expect(t, nil, reading.GoToChapter(2))
	expect(t, 11, reading.CurrentPage())
	expect(t, nil, reading.GoToChapter(3))
	expect(t, 21, reading.CurrentPage())
}
