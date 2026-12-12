export type ExerciseKind =
  | "thought-record"
  | "journal"
  | "behavioral-activation"
  | "breathing"
  | "grounding"
  | "exposure"
  | "worry"
  | "sleep";

export interface Exercise {
  kind: ExerciseKind;
  title: string;
  blurb: string;
  minutes: number;
  href: string;
  category: "Think it through" | "Do something" | "Calm down";
  /** Plain-language note for the therapist-facing library */
  clinical: string;
}

export const exercises: Exercise[] = [
  {
    kind: "thought-record",
    title: "Thought record",
    blurb: "Slow down a stressful thought and look at it from a few angles.",
    minutes: 10,
    href: "/exercises/thought-record",
    category: "Think it through",
    clinical:
      "Cognitive restructuring. Client captures a situation, automatic thought and emotion intensity, weighs evidence for and against, and writes a balanced thought.",
  },
  {
    kind: "behavioral-activation",
    title: "Plan a good thing",
    blurb: "Schedule one activity and rate how it actually went.",
    minutes: 5,
    href: "/exercises/behavioral-activation",
    category: "Do something",
    clinical:
      "Behavioral activation. Client schedules a valued activity, predicts pleasure, then compares with the actual rating to test predictions about low mood.",
  },
  {
    kind: "journal",
    title: "Guided journal",
    blurb: "Write for a few minutes, with a prompt to get you started.",
    minutes: 5,
    href: "/journal",
    category: "Think it through",
    clinical:
      "Structured self-monitoring and expressive writing. Entries are private unless the client chooses to share them.",
  },
  {
    kind: "breathing",
    title: "Paced breathing",
    blurb: "A guided rhythm to slow your breathing and settle your body.",
    minutes: 3,
    href: "/exercises/breathing",
    category: "Calm down",
    clinical: "Paced breathing for acute arousal. Client chooses 4-4-4-4 or 4-7-8 patterns.",
  },
  {
    kind: "grounding",
    title: "5-4-3-2-1 grounding",
    blurb: "Use your senses to come back to the present.",
    minutes: 3,
    href: "/exercises/grounding",
    category: "Calm down",
    clinical: "Sensory grounding for anxiety and dissociation. Five steps, one per sense.",
  },
  {
    kind: "worry",
    title: "Worry time",
    blurb: "Sort your worries into what you can act on and what you can set down.",
    minutes: 5,
    href: "/exercises/worry",
    category: "Think it through",
    clinical:
      "Worry postponement and problem-solving. Client sorts each worry into controllable or not, plans a next step for the ones they can act on, and practices setting the rest down.",
  },
  {
    kind: "exposure",
    title: "Fear ladder",
    blurb: "Build a ladder of small steps toward something you have been avoiding.",
    minutes: 10,
    href: "/exercises/exposure",
    category: "Do something",
    clinical:
      "Graded exposure hierarchy. Client orders feared situations, predicts distress for each, then records actual distress after trying it, to test predictions.",
  },
  {
    kind: "sleep",
    title: "Sleep diary",
    blurb: "Log last night's sleep to spot patterns.",
    minutes: 2,
    href: "/exercises/sleep",
    category: "Calm down",
    clinical: "Self-monitoring of bedtime, wake time, duration and perceived quality, to inform sleep-focused work.",
  },
];

export const exerciseByKind = Object.fromEntries(exercises.map((e) => [e.kind, e])) as Record<
  ExerciseKind,
  Exercise
>;

export const feelingWords = [
  "Anxious", "Overwhelmed", "Sad", "Irritable", "Lonely", "Ashamed",
  "Tired", "Numb", "Calm", "Hopeful", "Grateful", "Content", "Proud", "Energized",
];

export const contextTags = [
  "Work", "Sleep", "Family", "Friends", "Exercise", "Health",
  "Money", "Weather", "Social media", "Alone time",
];

export const journalPrompts = [
  "What is one thing that went better than expected today?",
  "What thought kept coming back today, and what did it feel like in your body?",
  "What would you say to a friend who had the same day?",
  "Describe a small moment you'd like to remember.",
  "What did you avoid today, and what might have helped?",
];

export const feelingGroups = [
  { name: "Heavy", words: ["Sad", "Lonely", "Numb", "Tired", "Ashamed", "Hopeless"] },
  { name: "Tense", words: ["Anxious", "Overwhelmed", "Irritable", "Restless", "Frustrated"] },
  { name: "Steady", words: ["Calm", "Content", "Relaxed", "Hopeful"] },
  { name: "Bright", words: ["Grateful", "Proud", "Energized", "Excited", "Joyful"] },
] as const;
