const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Bookmark, ChapterProgress, ReadingProgress } = require("./solution.js");

test("both progress types support bookmarks on every valid page", () => {
  for (const progress of [new ReadingProgress(30), new ChapterProgress(30, [1, 11, 21])]) {
    for (const page of [16, 30, 1]) {
      new Bookmark(page).open(progress);
      assert.equal(progress.currentPage(), page);
    }
    for (const page of [0, 31]) {
      assert.throws(() => new Bookmark(page).open(progress), RangeError);
      assert.equal(progress.currentPage(), 1);
    }
  }
});

test("chapter navigation still works", () => {
  const progress = new ChapterProgress(30, [1, 11, 21]);
  progress.goToChapter(2);
  assert.equal(progress.currentPage(), 11);
  progress.goToChapter(3);
  assert.equal(progress.currentPage(), 21);
});
