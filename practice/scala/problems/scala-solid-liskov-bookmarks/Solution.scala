import java.util.List
import scala.jdk.CollectionConverters.*

class ReadingProgress(pageCount: Int) {
  require(pageCount >= 1, "A book must have at least one page")
  private var page = 1

  def currentPage(): Int = page

  def goToPage(destination: Int): Unit = {
    require(destination >= 1 && destination <= pageCount, "Page is outside the book")
    page = destination
  }
}

class ChapterProgress(pageCount: Int, chapterStarts: List[Integer]) extends ReadingProgress(pageCount) {
  private val starts = chapterStarts.asScala.map(_.intValue()).toVector

  override def goToPage(destination: Int): Unit = {
    require(starts.contains(destination), "Only chapter starts can be opened")
    super.goToPage(destination)
  }

  def goToChapter(chapterNumber: Int): Unit = {
    require(chapterNumber >= 1 && chapterNumber <= starts.size, "Chapter is outside the book")
    goToPage(starts(chapterNumber - 1))
  }
}

class Bookmark(page: Int) {
  def open(progress: ReadingProgress): Unit = progress.goToPage(page)
}
