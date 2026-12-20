export const practiceSolutions = {
  "photo-sharing-feed": {
    intro: "All three designs serve the same newest-first feed. The difference is when they decide which posts belong in each reader’s feed.",
    designs: [
      {
        id: "simple-feed",
        title: "Simple solution — build the feed on request",
        summary: "Run one web app with one SQL database. Store photos, thumbnails, post metadata, and follow relationships in that database.",
        paths: [
          {
            label: "Publish a photo",
            stages: [
              [{ name: "Photographer", detail: "Uploads a photo" }],
              [{ name: "Web app", detail: "Creates the thumbnail during the upload" }],
              [{ name: "SQL database", detail: "Saves the post and both images" }],
            ],
          },
          {
            label: "Open the feed",
            stages: [
              [{ name: "Reader", detail: "Requests the next page" }],
              [{ name: "Web app", detail: "Queries followed accounts and assembles the page" }],
              [{ name: "Same SQL database", detail: "Supplies post records and image data" }],
            ],
          },
        ],
        caption: "Uploading, reading the feed, and serving images all draw on the same database.",
        notes: [
          { label: "Why start here", text: "A small app can ship quickly with one place to store and delete a post. New posts appear as soon as the database commits them." },
          { label: "Where it breaks down", text: "Every refresh repeats the feed query, and image traffic competes with those queries. This becomes a poor fit when a popular account sends many readers to their feeds at once." },
        ],
      },
      {
        id: "precomputed-feed",
        title: "Better solution — build each feed when someone posts",
        summary: "Move image files to object storage. Generate thumbnails in the background, then publish the ready post. A queue feeds workers that add the post ID to each follower’s feed index, a sorted list of posts for that reader.",
        paths: [
          {
            label: "Prepare and publish",
            stages: [
              [{ name: "Upload API", detail: "Stores the original photo in object storage" }],
              [{ name: "Media worker", detail: "Writes a thumbnail to object storage" }],
              [{ name: "Post database", detail: "Marks the post ready and records a publish event together" }],
            ],
          },
          {
            label: "Build followers’ feeds",
            stages: [
              [{ name: "Publish queue", detail: "Delivers the recorded event" }],
              [{ name: "Feed workers", detail: "Look up followers and add the post ID to each feed" }],
              [{ name: "Follower feed indexes", detail: "Keep IDs sorted by publication time" }],
            ],
          },
          {
            label: "Open the feed",
            stages: [
              [{ name: "Feed API", detail: "Reads one page of IDs from the reader’s index" }],
              [{ name: "Post database", detail: "Supplies current metadata and visibility" }],
              [{ name: "Reader", detail: "Gets the page and loads thumbnails through a CDN" }],
            ],
          },
        ],
        caption: "The workers do most of the feed assembly after publication. The CDN serves the image files separately.",
        notes: [
          { label: "Why it helps", text: "Opening the feed mostly reads a small range of an existing index. Workers can retry safely if an entry is unique for each reader and post ID." },
          { label: "Where it breaks down", text: "One post by an account with two million followers can create two million index entries. A burst like that can delay other posts beyond the one-minute freshness target." },
        ],
      },
      {
        id: "hybrid-feed",
        title: "Best fit at this scale — combine prepared and live feeds",
        summary: "Keep the image pipeline from the better solution. Prepare feeds for most accounts. For accounts with very large audiences, keep a single stream of recent posts for that author and merge it in when a follower opens the feed.",
        paths: [
          {
            label: "Distribute a ready post",
            stages: [
              [{ name: "Publish queue", detail: "Receives the ready post event" }],
              [{ name: "Delivery policy", detail: "Chooses a route based on the author’s audience" }],
              [
                { name: "Most accounts", detail: "Workers add the ID to follower feed indexes" },
                { name: "Very large accounts", detail: "Store the ID once in the author’s stream" },
              ],
            ],
          },
          {
            label: "Open the feed",
            stages: [
              [
                { name: "Follower feed index", detail: "Prepared entries for this reader" },
                { name: "Author streams", detail: "Posts from very large accounts this reader follows" },
              ],
              [{ name: "Feed API", detail: "Merges both sources and checks current post visibility" }],
              [{ name: "Reader", detail: "Gets one newest-first page and loads images through the CDN" }],
            ],
          },
        ],
        caption: "One post from a very large account creates one author-stream entry. Followers see it when their feed combines the two sources.",
        notes: [
          { label: "Keep paging predictable", text: "Sort both sources by publication time and post ID. Use both values from the last returned post as the cursor, let each source return older entries, and skip duplicate IDs while merging." },
          { label: "Make deletes visible", text: "Mark the post deleted in the post database first. Feed and post reads consult that state before returning the post. Clean up feed entries and remove the original and thumbnail separately, including purging image caches." },
          { label: "What to measure", text: "Track how long a published post takes to appear and how long feed requests take. Batch or cache author-stream reads, and adjust the audience cutoff using those measurements." },
        ],
      },
    ],
    sources: [
      { label: "Timelines at Scale, a talk by Twitter engineer Raffi Krikorian", href: "https://www.infoq.com/presentations/Twitter-Timeline-Scalability/" },
      { label: "Transactional outbox and retry-safe consumers", href: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html" },
      { label: "Removing cached files with CDN invalidation", href: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html" },
    ],
  },
};
