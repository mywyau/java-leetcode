import java.util.List;

class ReadingProgress {
    private final int pageCount;
    private int currentPage = 1;

    ReadingProgress(int pageCount) {
        if (pageCount < 1) {
            throw new IllegalArgumentException("A book must have at least one page");
        }
        this.pageCount = pageCount;
    }

    public int currentPage() {
        return currentPage;
    }

    public void goToPage(int page) {
        if (page < 1 || page > pageCount) {
            throw new IllegalArgumentException("Page is outside the book: " + page);
        }
        currentPage = page;
    }
}

class ChapterProgress extends ReadingProgress {
    private final List<Integer> chapterStarts;

    ChapterProgress(int pageCount, List<Integer> chapterStarts) {
        super(pageCount);
        this.chapterStarts = List.copyOf(chapterStarts);
    }

    @Override
    public void goToPage(int page) {
        if (!chapterStarts.contains(page)) {
            throw new IllegalArgumentException("Only chapter starts can be opened");
        }
        super.goToPage(page);
    }

    public void goToChapter(int chapterNumber) {
        if (chapterNumber < 1 || chapterNumber > chapterStarts.size()) {
            throw new IllegalArgumentException("Chapter is outside the book: " + chapterNumber);
        }
        goToPage(chapterStarts.get(chapterNumber - 1));
    }
}

class Bookmark {
    private final int page;

    Bookmark(int page) {
        this.page = page;
    }

    void open(ReadingProgress progress) {
        progress.goToPage(page);
    }
}
