from collections import defaultdict
from heapq import heappop, heappush


class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = defaultdict(list)
        self.following = defaultdict(set)

    def post_tweet(self, user_id: int, tweet_id: int) -> None:
        self.time += 1
        self.tweets[user_id].append((self.time, tweet_id))

    def get_news_feed(self, user_id: int) -> list[int]:
        latest = []
        for author in self.following[user_id] | {user_id}:
            index = len(self.tweets[author]) - 1
            if index >= 0:
                time, tweet = self.tweets[author][index]
                heappush(latest, (-time, tweet, author, index))

        result = []
        while latest and len(result) < 10:
            _, tweet, author, index = heappop(latest)
            result.append(tweet)
            if index > 0:
                time, older = self.tweets[author][index - 1]
                heappush(latest, (-time, older, author, index - 1))
        return result

    def follow(self, follower_id: int, followee_id: int) -> None:
        self.following[follower_id].add(followee_id)

    def unfollow(self, follower_id: int, followee_id: int) -> None:
        self.following[follower_id].discard(followee_id)
