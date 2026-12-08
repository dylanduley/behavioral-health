export interface Article {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
  body: string[];
  next: { label: string; href: string };
  cover: { id: string; by: string; handle: string };
}

export const articles: Article[] = [
  {
    slug: "what-is-cbt",
    cover: { id: "photo-1517971129774-8a2b38fa128e", by: "Hannah Olinger", handle: "hannaholinger" },
    title: "What CBT is, in plain words",
    minutes: 2,
    summary: "A practical way of working with thoughts, feelings and actions.",
    body: [
      "Cognitive behavioral therapy, or CBT, starts from a simple idea: what you think, how you feel, what your body does and what you do all affect one another. When something goes wrong in one part, the others often follow.",
      "That also means you can step in at any point. By noticing a thought and looking at it more closely, or by changing one small action, you can shift the whole loop.",
      "CBT is not about forcing positive thoughts. It is about thinking more accurately, and about trying things out to see what actually happens. Many people find it helps to practice between sessions, a little like practicing an instrument, because skills get easier with repetition.",
    ],
    next: { label: "Try a check-in", href: "/today" },
  },
  {
    slug: "thoughts-feelings-actions",
    cover: { id: "photo-1696299437505-ceb0fa8bfb38", by: "Kira Severinova", handle: "kira_severinova" },
    title: "Thoughts, feelings and actions",
    minutes: 2,
    summary: "The same event can feel very different depending on how you read it.",
    body: [
      "Imagine your manager replies to your message with a single word. One reading is “I must be in trouble.” That thought tends to bring worry, and worry may lead you to avoid your manager or to over-explain yourself.",
      "Another reading is “They are busy and being brief.” That thought brings a calmer feeling, and you carry on with your day.",
      "The event did not change. The interpretation did. Noticing the thought that sits between an event and a feeling is the first skill in CBT, and a thought record is a way to practice it.",
    ],
    next: { label: "Start a thought record", href: "/exercises/thought-record" },
  },
  {
    slug: "thinking-traps",
    cover: { id: "photo-1693880342323-1436747e5b8d", by: "Vinu T", handle: "happy_pixel" },
    title: "Thinking traps everyone falls into",
    minutes: 3,
    summary: "Common patterns that make hard moments feel harder.",
    body: [
      "Minds take shortcuts, and some shortcuts are unhelpful. Mind reading, catastrophizing, all-or-nothing thinking and labeling yourself are a few common ones. Everyone uses them sometimes, especially when stressed or tired.",
      "Naming a trap does not mean your thought is wrong, and it does not mean you are. It just gives you a little distance, so you can ask: what is the evidence, what else could be true, and what would I say to a friend?",
      "Over time, many people notice that they lean on one or two favorite traps. Your thought record history shows which ones you reach for most.",
    ],
    next: { label: "See your past records", href: "/exercises/thought-record/history" },
  },
  {
    slug: "activity-and-mood",
    cover: { id: "photo-1637139881232-89f390f2f5ae", by: "Annie Spratt", handle: "anniespratt" },
    title: "Why doing things can help, even when you do not feel like it",
    minutes: 3,
    summary: "How low mood and low activity feed each other, and how to break the loop.",
    body: [
      "When mood is low, it is natural to do less. But doing less usually means fewer moments of enjoyment or accomplishment, which can lower mood further.",
      "Behavioral activation works on the action side of the loop. Rather than waiting to feel motivated, you plan something small and do it, then notice how it went. Motivation often follows action rather than the other way around.",
      "Start smaller than seems necessary: a short walk, a message to a friend, one tidy shelf. Guess how much you will enjoy it first, then compare. People are often surprised that it went better than they predicted, and that gap is useful information.",
    ],
    next: { label: "Plan a good thing", href: "/exercises/behavioral-activation" },
  },
  {
    slug: "calming-the-body",
    cover: { id: "photo-1493657699097-e2b96d30df56", by: "Brooke Cagle", handle: "brookecagle" },
    title: "Calming your body",
    minutes: 2,
    summary: "Why slow breathing and grounding can take the edge off.",
    body: [
      "Anxiety is partly your body's alarm system. Your heart speeds up, your breathing gets shallow, and your muscles tighten, even when there is no physical danger.",
      "Breathing out for a little longer than you breathe in, or noticing five things you can see and four you can touch, gives your body a different signal. These skills do not make problems disappear, but they can lower the intensity enough that you can think more clearly.",
      "They work best when practiced while you are calm, so they are easier to reach for when you are not.",
    ],
    next: { label: "Try paced breathing", href: "/exercises/breathing" },
  },
  {
    slug: "getting-more-help",
    cover: { id: "photo-1753351055553-dc74d82ea7b5", by: "Vitaly Gariev", handle: "silverkblack" },
    title: "When to reach for more support",
    minutes: 2,
    summary: "This app supports therapy. It is not for emergencies.",
    body: [
      "Self-help tools can be useful, but they are not a replacement for care. If things feel heavier, if sleep or daily life is being badly disrupted, or if your tools are not helping, tell your therapist or doctor.",
      "If you are having thoughts of hurting yourself or ending your life, you do not have to wait for an appointment. In the United States you can call or text 988 at any time, or call 911 if you are in immediate danger.",
      "Notes in this app are not monitored for emergencies. A safety plan, written while you are feeling okay, can be a helpful thing to have ready.",
    ],
    next: { label: "Open my safety plan", href: "/safety-plan" },
  },
];

export const articleBySlug = (slug: string): Article | undefined => articles.find((a) => a.slug === slug);

export const coverUrl = (id: string, w = 1200) => `https://images.unsplash.com/${id}?fm=jpg&q=75&w=${w}&auto=format&fit=crop`;
