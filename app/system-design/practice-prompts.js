export const practicePromptGroups = [
  {
    id: "product-systems",
    title: "Product systems",
    prompts: [
      {
        slug: "photo-sharing-feed",
        title: "Photo-sharing feed",
        situation: "Users upload photos, follow accounts, and see recent posts from the people they follow.",
        requirements: [
          "Show the newest posts first and let users page through older posts.",
          "A new post should appear within a minute. Some accounts have millions of followers.",
          "Deleted photos should disappear from feeds as well as from the original post.",
        ],
        questions: [
          "Where will you store photo files and their metadata?",
          "Will you assemble feeds when users open them, when someone posts, or use both approaches?",
          "How does a post from a very popular account affect your design?",
        ],
        sketch: "Trace a photo from upload to the first page of a follower’s feed. Mark where thumbnails are generated and where the feed is assembled.",
        related: ["data-ownership-and-consistency", "event-driven-architecture"],
      },
      {
        slug: "url-shortener",
        title: "URL shortener",
        situation: "A service creates short links that redirect readers to longer URLs.",
        requirements: [
          "Each short code maps to one destination. A user can optionally request a custom code.",
          "The service receives many more redirects than requests to create links.",
          "Users can disable links they created, including links that are already cached.",
        ],
        questions: [
          "How will you assign codes and prevent two users from claiming the same one?",
          "What would you cache along the redirect path?",
          "How quickly should a disabled link stop working, and how will you meet that expectation?",
        ],
        sketch: "Draw the creation and redirect paths. Mark which data the service reads or writes at each step.",
        related: ["api-boundaries", "data-ownership-and-consistency"],
      },
      {
        slug: "ticket-booking",
        title: "Ticket booking system",
        situation: "Concertgoers choose numbered seats, hold them, then pay to confirm their booking.",
        requirements: [
          "A seat can belong to only one confirmed booking.",
          "A hold lasts five minutes. Unpaid seats then become available again.",
          "Popular events receive a burst of requests when sales open.",
        ],
        questions: [
          "What happens when two people try to hold the same seat at the same time?",
          "Can the seat map lag behind the booking record? Where must it be correct?",
          "How will you handle a payment result that arrives after the hold expires?",
        ],
        sketch: "Draw the seat states and trace a booking through them. Include a competing hold and a late payment result.",
        related: ["data-ownership-and-consistency", "resilience-and-fault-tolerance"],
      },
      {
        slug: "online-checkout",
        title: "Online checkout",
        situation: "A shop turns a basket into an order, reserves stock, and charges the customer.",
        requirements: [
          "Submitting checkout twice for the same basket should create only one order.",
          "A declined payment releases reserved stock.",
          "The customer can check the order status after closing the checkout page.",
        ],
        questions: [
          "Which part of the system owns orders, stock, and payment status?",
          "What happens if the payment provider charges the customer but its response times out?",
          "Which steps must finish before you respond, and which can continue in the background?",
        ],
        sketch: "Trace a successful checkout and a checkout with an unknown payment result. Mark when the order status changes.",
        related: ["modular-monolith", "api-boundaries"],
      },
    ],
  },
  {
    id: "real-time-systems",
    title: "Real-time systems",
    prompts: [
      {
        slug: "team-chat",
        title: "Team chat app",
        situation: "Team members exchange messages in channels from phones and laptops.",
        requirements: [
          "Online users should see new messages within a few seconds.",
          "Users can reconnect after being offline and load what they missed.",
          "Messages should appear in a consistent order within each channel.",
        ],
        questions: [
          "How does an online client receive new messages?",
          "What identifier or cursor should a client save to catch up when it reconnects?",
          "How will you handle a send that succeeds on the server but is retried by the client?",
        ],
        sketch: "Trace one message to an online recipient and then to an offline recipient who reconnects later.",
        related: ["event-driven-architecture", "data-ownership-and-consistency"],
      },
      {
        slug: "notifications",
        title: "Notification service",
        situation: "A marketplace sends order updates by email and push notification according to user preferences.",
        requirements: [
          "Users can enable or disable each notification channel.",
          "Delivery on one channel continues if the other provider is unavailable.",
          "Retries should avoid sending duplicate order updates.",
        ],
        questions: [
          "When will you check a user’s preferences if they can change while a message is queued?",
          "How will you isolate delivery by channel and handle a slow provider?",
          "What delivery information would help you investigate a missing update?",
        ],
        sketch: "Trace an order update through preference checks and both delivery channels. Mark where delivery status is recorded.",
        related: ["event-driven-architecture", "observability"],
      },
      {
        slug: "collaborative-documents",
        title: "Collaborative document editor",
        situation: "Several people can edit the same text document while seeing one another’s changes.",
        requirements: [
          "Support up to 20 active editors on a document.",
          "Changes should appear for other editors within a second during normal use.",
          "An editor can lose their connection briefly and continue typing.",
        ],
        questions: [
          "What does the client send when someone types, deletes, or pastes text?",
          "How will you handle two edits at the same text position?",
          "What does a reconnecting client fetch, and what happens to its pending edits?",
        ],
        sketch: "Draw two editors sending changes to the same document. Follow what each editor sees when one reconnects.",
        related: ["data-ownership-and-consistency", "cap-theorem"],
      },
      {
        slug: "delivery-tracking",
        title: "Live delivery tracking",
        situation: "Customers watch their own active delivery on a map and see when the location was last updated.",
        requirements: [
          "A courier’s app sends its location every five seconds during an active delivery.",
          "Customers can access tracking for their own order until the delivery ends.",
          "Updates may arrive late or out of order when a courier has weak coverage.",
        ],
        questions: [
          "How will you choose the latest location when updates arrive out of order?",
          "Should the customer’s map poll or receive updates as they arrive?",
          "When should the map mark a location as stale, and when does tracking access end?",
        ],
        sketch: "Trace an update from the courier’s phone to the customer’s map. Include the last known location during a dropped connection.",
        related: ["api-boundaries", "resilience-and-fault-tolerance"],
      },
    ],
  },
  {
    id: "data-and-media",
    title: "Data and media",
    prompts: [
      {
        slug: "file-sharing",
        title: "File-sharing service",
        situation: "Users upload large documents and share time-limited download links.",
        requirements: [
          "Support uploads up to 2 GB and allow a dropped upload to resume.",
          "A file must finish uploading before it can be downloaded.",
          "File owners can revoke a shared link before it expires.",
        ],
        questions: [
          "Which information belongs in the file store and which belongs in a metadata database?",
          "How will the client and server agree on which parts still need to be uploaded?",
          "How will you enforce expiry and revocation on the download path?",
        ],
        sketch: "Draw the upload, sharing, and download paths. Identify where each path checks the file’s state and permissions.",
        related: ["api-boundaries", "data-ownership-and-consistency"],
      },
      {
        slug: "search-autocomplete",
        title: "Search autocomplete",
        situation: "A library website suggests book titles as readers type into the search box.",
        requirements: [
          "The site searches a catalogue of one million titles.",
          "Suggestions should appear within 100 milliseconds after the request reaches the server.",
          "Catalogue changes should become searchable within an hour.",
        ],
        questions: [
          "What would you index so that finding titles by prefix is fast?",
          "How will you rank matches for a very short or popular prefix?",
          "How will index updates reach the serving system without interrupting searches?",
        ],
        sketch: "Draw the indexing and suggestion request paths. Mark where popular prefixes might be cached.",
        related: ["cqrs", "observability"],
      },
      {
        slug: "video-streaming",
        title: "Video streaming service",
        situation: "Creators upload recorded videos and viewers play them back on different devices and connections.",
        requirements: [
          "An uploaded video becomes playable after processing.",
          "The player can change video quality during playback.",
          "A popular video should play for many viewers at the same time.",
        ],
        questions: [
          "What happens between upload and the video becoming playable?",
          "What should the player request when a viewer starts or seeks within a video?",
          "Which files can be cached near viewers, and what happens when processing fails?",
        ],
        sketch: "Trace an upload through processing and a viewer request through playback. Mark the media store and cache.",
        related: ["event-driven-architecture", "resilience-and-fault-tolerance"],
      },
      {
        slug: "analytics-dashboard",
        title: "Analytics dashboard",
        situation: "Store owners see hourly page views and orders in a dashboard.",
        requirements: [
          "Totals should refresh within five minutes.",
          "Events may be sent twice or arrive after their hour has ended.",
          "Store owners can view the last 30 days of hourly totals.",
        ],
        questions: [
          "Which events will you accept, and which identifiers will you use to deduplicate them?",
          "Will you compute totals when events arrive or when someone opens the dashboard?",
          "When should a late event revise a previous total, and how will users see the revision?",
        ],
        sketch: "Trace one order event to a dashboard total. Show what happens if the same event arrives twice or arrives late.",
        related: ["cqrs", "event-driven-architecture"],
      },
    ],
  },
  {
    id: "platform-services",
    title: "Platform services",
    prompts: [
      {
        slug: "background-job-queue",
        title: "Background job queue",
        situation: "An app generates large reports in the background and tells users when their reports are ready.",
        requirements: [
          "A report request should return immediately with a job ID.",
          "Users can see whether a job is queued, running, ready, or failed.",
          "Workers may stop partway through a job. The service should recover without presenting duplicate reports.",
        ],
        questions: [
          "How does a request become a job, and when does a worker acknowledge it?",
          "Which failures should be retried, and when should a job stop retrying?",
          "What prevents a second worker from publishing another report for the same job?",
        ],
        sketch: "Trace a report request through the queue and a worker. Mark where status and completed reports are stored.",
        related: ["event-driven-architecture", "resilience-and-fault-tolerance"],
      },
      {
        slug: "rate-limiter",
        title: "Rate limiter",
        situation: "An API allows each client up to 100 requests per minute across several servers.",
        requirements: [
          "Requests from the same client count towards the same limit on every server.",
          "Clients who exceed their limit should learn when they can retry.",
          "The limiter should add little delay to normal requests.",
        ],
        questions: [
          "How will you identify clients and count requests?",
          "How will you handle two servers updating the same client’s count at once?",
          "What should the API do if its shared rate-limit store is unavailable?",
        ],
        sketch: "Draw a request through the API and rate-limit store. Show both an allowed request and a rejected request.",
        related: ["api-boundaries", "resilience-and-fault-tolerance"],
      },
      {
        slug: "feature-flags",
        title: "Feature flag service",
        situation: "A team rolls out a feature to 5% of users and can switch it off quickly if errors rise.",
        requirements: [
          "The same active user should get a consistent result across application instances.",
          "An emergency off switch should reach application instances within 30 seconds.",
          "Applications should keep serving traffic during a short flag service outage.",
        ],
        questions: [
          "How will you assign users to a stable rollout group?",
          "Where will applications evaluate the rule, and how will they hear about changes?",
          "Which flag value should an application use if it cannot fetch an update?",
        ],
        sketch: "Draw how a flag change reaches applications. Walk through a normal evaluation and the emergency off switch.",
        related: ["resilience-and-fault-tolerance", "observability"],
      },
      {
        slug: "webhook-delivery",
        title: "Webhook delivery service",
        situation: "An order platform sends status changes to merchant applications that subscribe to them.",
        requirements: [
          "Each subscription has its own destination and delivery history.",
          "Temporary failures should trigger retries that slow down over time.",
          "Deliveries to other merchants continue when one destination is slow or unavailable.",
        ],
        questions: [
          "How will you store delivery attempts and decide which ones are ready to retry?",
          "What event identifier should a merchant use to recognise a redelivery?",
          "How can a merchant investigate or replay a failed delivery?",
        ],
        sketch: "Trace an order event to two merchants. Show how a successful delivery and a retry progress independently.",
        related: ["event-driven-architecture", "observability"],
      },
    ],
  },
];

export function findPracticePrompt(slug) {
  return practicePromptGroups.flatMap(({ prompts }) => prompts).find((prompt) => prompt.slug === slug);
}
