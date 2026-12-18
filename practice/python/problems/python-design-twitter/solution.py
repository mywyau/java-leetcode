class Twitter:
    def __init__(self) -> None:
        raise NotImplementedError

    def post_tweet(self, user_id: int, tweet_id: int) -> None:
        raise NotImplementedError

    def get_news_feed(self, user_id: int) -> list[int]:
        raise NotImplementedError

    def follow(self, follower_id: int, followee_id: int) -> None:
        raise NotImplementedError

    def unfollow(self, follower_id: int, followee_id: int) -> None:
        raise NotImplementedError
