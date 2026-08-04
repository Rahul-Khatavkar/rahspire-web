import type { SelectOption } from "@components/ui/Select";
import type { FieldErrors } from "@app-types/generator";

/**
 * YouTube Description Generator configuration.
 *
 * Mirrors the previous generator configs exactly in shape and intent —
 * everything specific to THIS tool (field options, defaults,
 * validation, mock generation) lives here, self-contained.
 */

export interface YoutubeDescriptionFormValues extends Record<string, string> {
  topic: string;
  category: string;
  tone: string;
  audience: string;
  keywords: string;
  includeCta: string;
}

export const CATEGORY_OPTIONS: readonly SelectOption[] = [
    { value: "", label: "-- Select Category --" },

   { value: "technology", label: "Technology" },
  { value: "gaming", label: "Gaming" },
  { value: "education", label: "Education" },
  { value: "business", label: "Business" },
  { value: "lifestyle", label: "Lifestyle" },
  { value: "finance", label: "Finance" },
  { value: "entertainment", label: "Entertainment" },
  { value: "music", label: "Music" },
  { value: "sports", label: "Sports" },
  { value: "fitness", label: "Fitness" },
  { value: "health", label: "Health" },
  { value: "travel", label: "Travel" },
  { value: "food", label: "Food & Cooking" },
  { value: "fashion", label: "Fashion" },
  { value: "beauty", label: "Beauty" },
  { value: "automobile", label: "Automobile" },
  { value: "science", label: "Science" },
  { value: "news", label: "News" },
  { value: "movies", label: "Movies & TV" },
  { value: "anime", label: "Anime" },
  { value: "kids", label: "Kids" },
  { value: "pets", label: "Pets" },
  { value: "motivation", label: "Motivation" },
];

export const TONE_OPTIONS: readonly SelectOption[] = [
    { value: "", label: "-- Select Tone --" },

    { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "friendly", label: "Friendly" },
  { value: "educational", label: "Educational" },
  { value: "storytelling", label: "Storytelling" },
  { value: "funny", label: "Funny" },
  { value: "persuasive", label: "Persuasive" },
  { value: "clickworthy", label: "Click-Worthy" },
  { value: "seo", label: "SEO Optimized" },
  { value: "promotional", label: "Promotional" },
  { value: "luxury", label: "Luxury" },
  { value: "minimal", label: "Minimal" },
  { value: "emotional", label: "Emotional" },
  { value: "motivational", label: "Motivational" },
];

export const INCLUDE_CTA_OPTIONS: readonly SelectOption[] = [
    { value: "", label: "-- Select Option --" },
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

// Selects always start on a real (non-placeholder) option, so only the
// free-text Video Topic field needs required-field validation.
export const YOUTUBE_DESCRIPTION_FORM_INITIAL_VALUES: YoutubeDescriptionFormValues = {
  topic: "",
  category: "",
  tone: "",
  audience: "",
  keywords: "",
  includeCta: "", // "yes"
};

const MIN_TOPIC_LENGTH = 3;

export function validateYoutubeDescriptionForm(
  values: YoutubeDescriptionFormValues,
): FieldErrors<YoutubeDescriptionFormValues> {
  const errors: FieldErrors<YoutubeDescriptionFormValues> = {};

  if (values.topic.trim().length === 0) {
    errors.topic = "Tell us what the video is about.";
  } else if (values.topic.trim().length < MIN_TOPIC_LENGTH) {
    errors.topic = `Please enter at least ${MIN_TOPIC_LENGTH} characters.`;
  }
  if (!values.category) {
  errors.category = "Please select a category.";
}

if (!values.tone) {
  errors.tone = "Please select a tone.";
}

if (!values.includeCta) {
  errors.includeCta = "Please select an option.";
}

  return errors;
}

const OPENING_EMOJI_BY_TONE: Record<string, string> = {
   professional: "📌",
  casual: "😊",
  friendly: "👋",
  funny: "😂",
  witty: "😏",
  inspirational: "✨",
  motivational: "💪",
  educational: "🎓",
  persuasive: "🎯",
  promotional: "📣",
  luxury: "💎",
  minimal: "⚪",
  bold: "🔥",
  confident: "🚀",
  emotional: "❤️",
  storytelling: "📖",
  sarcastic: "🙃",
  playful: "🎉",
  clickworthy: "👀",
  seo: "🔍",
};

const OPENING_LINE_BY_TONE: Record<string, (topic: string) => string> = {
 professional: (topic) => `Want a clear, no-nonsense breakdown of ${topic}?`,
  casual: (topic) => `Let's dive into ${topic}!`,
  friendly: (topic) => `Hey! Let's talk about ${topic} today.`,
  funny: (topic) => `You won't believe what ${topic} can actually do 😂`,
  witty: (topic) => `Think you already know ${topic}? Think again.`,
  inspirational: (topic) => `Ready to take your ${topic} journey to the next level?`,
  motivational: (topic) => `Today's the perfect day to master ${topic}.`,
  educational: (topic) => `Want to actually understand ${topic}, step by step?`,
  persuasive: (topic) => `Here's why everyone is talking about ${topic}.`,
  promotional: (topic) => `Discover everything you need to know about ${topic}.`,
  luxury: (topic) => `Experience ${topic} like never before.`,
  minimal: (topic) => `${topic}. Simple. Clear. Effective.`,
  bold: (topic) => `Stop wasting time on ${topic}. Here's what works.`,
  confident: (topic) => `Master ${topic} with confidence.`,
  emotional: (topic) => `${topic} changed more than I expected.`,
  storytelling: (topic) => `Here's what happened when I finally tackled ${topic}.`,
  sarcastic: (topic) => `Apparently everyone is an expert on ${topic}...`,
  playful: (topic) => `Let's have some fun with ${topic}!`,
};

const SUMMARY_BY_TONE: Record<string, (topic: string, audiencePhrase: string) => string> =
  {
      professional: (topic, a) =>
    `In this video, we'll cover ${topic} with practical examples${a} to help you get results quickly.`,

  casual: (topic, a) =>
    `Let's explore ${topic} together${a} in a simple and easy-to-follow way.`,

  friendly: (topic, a) =>
    `I'm breaking down ${topic}${a} so anyone can follow along.`,

  funny: (topic, a) =>
    `We'll have some fun while learning ${topic}${a}, without making things complicated.`,

  witty: (topic, a) =>
    `Expect a few surprises as we explore ${topic}${a}.`,

  inspirational: (topic, a) =>
    `This video will inspire you to take the next step in ${topic}${a}.`,

  motivational: (topic, a) =>
    `You'll leave this video feeling confident about ${topic}${a}.`,

  educational: (topic, a) =>
    `We'll explain ${topic} step by step${a} with clear examples.`,

  persuasive: (topic, a) =>
    `By the end you'll understand why ${topic} matters${a}.`,

  promotional: (topic, a) =>
    `Discover the benefits of ${topic}${a} and how to make the most of it.`,

  luxury: (topic, a) =>
    `Experience the premium side of ${topic}${a}.`,

  minimal: (topic, a) =>
    `Only the essentials of ${topic}${a}. Nothing unnecessary.`,

  bold: (topic, a) =>
    `No fluff. Just the most effective approach to ${topic}${a}.`,

  confident: (topic, a) =>
    `We'll help you master ${topic}${a} with confidence.`,

  emotional: (topic, a) =>
    `We'll explore the real emotions and experiences behind ${topic}${a}.`,

  storytelling: (topic, a) =>
    `I'm sharing my journey with ${topic}${a}, including the wins and mistakes.`,

  sarcastic: (topic, a) =>
    `Let's separate the myths from reality about ${topic}${a}.`,

  playful: (topic, a) =>
    `Learning ${topic}${a} doesn't have to be boring!`,
  };

const CLOSING_LINE_BY_TONE: Record<string, string> = {
  professional: "Thanks for watching. Keep learning and improving.",
  casual: "Hope you enjoyed it!",
  friendly: "Thanks for spending your time with me today!",
  funny: "See you in the next one 😄",
  witty: "Now go impress someone with your new knowledge.",
  inspirational: "Keep believing in yourself and keep growing.",
  motivational: "Success comes from taking action. Start today!",
  educational: "Keep practicing and applying what you've learned.",
  persuasive: "Give it a try—you'll be surprised by the results.",
  promotional: "Don't miss our future content!",
  luxury: "See you in the next premium experience.",
  minimal: "See you next time.",
  bold: "Now it's your turn.",
  confident: "You've got this!",
  emotional: "Thanks for being part of this journey.",
  storytelling: "Every story starts with one step. Keep going.",
  sarcastic: "Until next time... try not to believe everything online 😄",
  playful: "Catch you in the next adventure! 🎉",
};

const CTA_LINE =
  "\u{1F44D} If you found this video helpful, don't forget to Like, Subscribe, and turn on notifications for more content.";

function buildHashtags(topic: string, keywords: string, category: string): string {
  const fromKeywords = keywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean)
    .map((k) => `#${k.replace(/\s+/g, "")}`);

  const fromTopic = topic
    .split(/\s+/)
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => `#${word.replace(/[^a-zA-Z0-9]/g, "")}`)
    .filter((tag) => tag.length > 1);

  const categoryTag = `#${category.charAt(0).toUpperCase()}${category.slice(1)}`;

  const allTags = [...fromKeywords, ...fromTopic, categoryTag, "#Tutorial"];
  const uniqueTags = Array.from(new Set(allTags)).filter(Boolean);

  return uniqueTags.slice(0, 5).join(" ");
}

const SIMULATED_GENERATION_DELAY_MS = 1200;

/**
 * simulateGenerateYoutubeDescription — Phase 6.4 stand-in for a real AI
 * call.
 *
 * Resolves after a fixed delay with a SINGLE, complete, structured
 * description (opening line, summary, closing line, optional CTA,
 * hashtags) — per the PRD, the description generator returns one
 * paste-ready result per request, not a set of short alternatives.
 * `GeneratorOutput` already renders any-length arrays, so a one-item
 * array here reuses it unmodified.
 */
export function simulateGenerateYoutubeDescription(
  values: YoutubeDescriptionFormValues,
): Promise<string[]> {
  const topic = values.topic.trim();
  const emoji = OPENING_EMOJI_BY_TONE[values.tone] ?? OPENING_EMOJI_BY_TONE.professional;
  const openingLine = (
    OPENING_LINE_BY_TONE[values.tone] ?? OPENING_LINE_BY_TONE.professional
  )(topic);
  const audiencePhrase = values.audience.trim() ? ` for ${values.audience.trim()}` : "";
  const summary = (SUMMARY_BY_TONE[values.tone] ?? SUMMARY_BY_TONE.professional)(
    topic,
    audiencePhrase,
  );
  const closingLine =
    CLOSING_LINE_BY_TONE[values.tone] ?? CLOSING_LINE_BY_TONE.professional;
  const hashtags = buildHashtags(topic, values.keywords, values.category);

  const paragraphs = [
    `${emoji} ${openingLine}`,
    summary,
    closingLine,
    ...(values.includeCta === "yes" ? [CTA_LINE] : []),
    hashtags,
  ];

  const description = paragraphs.filter(Boolean).join("\n\n");

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve([description]);
    }, SIMULATED_GENERATION_DELAY_MS);
  });
}
