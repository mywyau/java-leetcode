export class ReadingProgress {
  private page = 1;

  constructor(private readonly pageCount: number) {
    if (pageCount < 1) throw new RangeError("A book must have at least one page");
  }

  currentPage(): number { return this.page; }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount) throw new RangeError("Page is outside the book");
    this.page = page;
  }
}

export class ChapterProgress extends ReadingProgress {
  private readonly starts: number[];

  constructor(pageCount: number, chapterStarts: number[]) {
    super(pageCount);
    this.starts = [...chapterStarts];
  }

  override goToPage(page: number): void {
    if (!this.starts.includes(page)) throw new RangeError("Only chapter starts can be opened");
    super.goToPage(page);
  }

  goToChapter(chapterNumber: number): void {
    if (chapterNumber < 1 || chapterNumber > this.starts.length) throw new RangeError("Chapter is outside the book");
    this.goToPage(this.starts[chapterNumber - 1]);
  }
}

export class Bookmark {
  constructor(private readonly page: number) {}

  open(progress: ReadingProgress): void { progress.goToPage(this.page); }
}
