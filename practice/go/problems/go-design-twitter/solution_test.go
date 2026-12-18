package exercise

import "testing"

func TestExamplesAndEdgeCases(t *testing.T) {
	app := NewTwitter()
	app.PostTweet(1, 10)
	app.Follow(1, 2)
	app.PostTweet(2, 20)
	expect(t, []int{20, 10}, app.GetNewsFeed(1))
	app.Unfollow(1, 2)
	expect(t, []int{10}, app.GetNewsFeed(1))
	expect(t, []int{}, app.GetNewsFeed(3))
}
