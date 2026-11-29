class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Twitter app = new Twitter();
        app.postTweet(1, 10);
        app.follow(1, 2);
        app.postTweet(2, 20);
        expect(list(20, 10), app.getNewsFeed(1));
        app.unfollow(1, 2);
        expect(list(10), app.getNewsFeed(1));
        expect(list(), app.getNewsFeed(3));
    }
}
