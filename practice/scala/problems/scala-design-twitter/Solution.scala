import scala.jdk.CollectionConverters.*

class Twitter {
  def postTweet(userId: Int, tweetId: Int): Unit = ???

  def getNewsFeed(userId: Int): java.util.List[java.lang.Integer] = ???

  def follow(followerId: Int, followeeId: Int): Unit = ???

  def unfollow(followerId: Int, followeeId: Int): Unit = ???
}
