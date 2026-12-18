from check_helpers import PracticeChecks
from solution import Twitter


class Checks(PracticeChecks):
    def test_examples_and_edge_cases(self):
        app = Twitter()
        app.post_tweet(1, 10)
        app.follow(1, 2)
        app.post_tweet(2, 20)
        self.expect([20, 10], app.get_news_feed(1))
        app.unfollow(1, 2)
        self.expect([10], app.get_news_feed(1))
        self.expect([], app.get_news_feed(3))
