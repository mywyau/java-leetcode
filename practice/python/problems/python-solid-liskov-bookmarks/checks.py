from unittest import TestCase

from solution import Bookmark, ChapterProgress, ReadingProgress


class Checks(TestCase):
    def test_bookmarks_have_the_same_rules_for_both_progress_types(self):
        for progress in [ReadingProgress(30), ChapterProgress(30, [1, 11, 21])]:
            with self.subTest(progress=type(progress).__name__):
                for page in [16, 30, 1]:
                    Bookmark(page).open(progress)
                    self.assertEqual(progress.current_page(), page)
                for invalid in [0, 31]:
                    with self.assertRaises(ValueError):
                        Bookmark(invalid).open(progress)
                    self.assertEqual(progress.current_page(), 1)

    def test_chapter_navigation(self):
        progress = ChapterProgress(30, [1, 11, 21])
        for chapter, page in [(2, 11), (3, 21)]:
            progress.go_to_chapter(chapter)
            self.assertEqual(progress.current_page(), page)
