const { test } = require("node:test");
const { expect } = require("./check-helpers.cjs");
const { Twitter } = require("./solution.js");

test("examples and edge cases", () => {
  const app = new Twitter();
  app.postTweet(1, 10);
  app.follow(1, 2);
  app.postTweet(2, 20);
  expect([20, 10], app.getNewsFeed(1));
  app.unfollow(1, 2);
  expect([10], app.getNewsFeed(1));
  expect([], app.getNewsFeed(3));
});
