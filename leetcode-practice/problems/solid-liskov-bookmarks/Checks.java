import java.util.List;

class Checks extends PracticeChecks {
    public static void main(String[] args) {
        checkBookmarks(new ReadingProgress(30));

        ChapterProgress chapterProgress = new ChapterProgress(30, List.of(1, 11, 21));
        checkBookmarks(chapterProgress);
        chapterProgress.goToChapter(2);
        expect(11, chapterProgress.currentPage());
        chapterProgress.goToChapter(3);
        expect(21, chapterProgress.currentPage());
    }

    private static void checkBookmarks(ReadingProgress progress) {
        new Bookmark(16).open(progress);
        expect(16, progress.currentPage());

        new Bookmark(30).open(progress);
        expect(30, progress.currentPage());

        new Bookmark(1).open(progress);
        expect(1, progress.currentPage());

        expectInvalidPage(0, progress);
        expectInvalidPage(31, progress);
    }

    private static void expectInvalidPage(int page, ReadingProgress progress) {
        int pageBeforeOpening = progress.currentPage();
        try {
            new Bookmark(page).open(progress);
            throw new AssertionError("Expected page " + page + " to be rejected");
        } catch (IllegalArgumentException expected) {
            expect(pageBeforeOpening, progress.currentPage());
        }
    }
}
