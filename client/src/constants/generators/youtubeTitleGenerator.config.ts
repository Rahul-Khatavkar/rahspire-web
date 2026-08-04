import type { SelectOption } from "@components/ui/Select";
import type { FieldErrors } from "@app-types/generator";

/**
 * YouTube Title Generator configuration.
 *
 * Mirrors captionGenerator.config.ts / hookGenerator.config.ts exactly
 * in shape and intent — everything specific to THIS tool (field
 * options, defaults, validation, mock generation) lives here,
 * self-contained.
 */

export interface YoutubeTitleFormValues extends Record<string, string> {
  topic: string;
  category: string;
  tone: string;
  audience: string;
  keywords: string;
  count: string;
}

export const CATEGORY_OPTIONS: readonly SelectOption[] = [
   { value: "", label: "-- Select Category --" },
  { value: "technology", label: "Technology" },
  { value: "gaming", label: "Gaming" },
  { value: "education", label: "Education" },
  { value: "business", label: "Business" },
  { value: "finance", label: "Finance" },
  { value: "marketing", label: "Marketing" },
  { value: "entrepreneurship", label: "Entrepreneurship" },
  { value: "lifestyle", label: "Lifestyle" },
  { value: "fitness", label: "Fitness & Health" },
  { value: "food", label: "Food & Cooking" },
  { value: "travel", label: "Travel" },
  { value: "fashion", label: "Fashion & Beauty" },
  { value: "music", label: "Music" },
  { value: "sports", label: "Sports" },
  { value: "automobile", label: "Automobile" },
  { value: "science", label: "Science" },
  { value: "news", label: "News" },
  { value: "entertainment", label: "Entertainment" },
  { value: "movies", label: "Movies & TV" },
  { value: "anime", label: "Anime" },
  { value: "kids", label: "Kids" },
  { value: "pets", label: "Pets & Animals" },
  { value: "diy", label: "DIY & Crafts" },
  { value: "productivity", label: "Productivity" },
  { value: "selfimprovement", label: "Self Improvement" },
  { value: "ai", label: "Artificial Intelligence" },
];

export const TONE_OPTIONS: readonly SelectOption[] = [
    { value: "", label: "-- Select Tone --" },
   { value: "professional", label: "Professional" },
  { value: "curiosity", label: "Curiosity" },
  { value: "exciting", label: "Exciting" },
  { value: "educational", label: "Educational" },
  { value: "bold", label: "Bold" },
  { value: "clickworthy", label: "Click-Worthy" },
  { value: "viral", label: "Viral" },
  { value: "emotional", label: "Emotional" },
  { value: "storytelling", label: "Storytelling" },
  { value: "funny", label: "Funny" },
  { value: "luxury", label: "Luxury" },
  { value: "minimal", label: "Minimal" },
  { value: "controversial", label: "Controversial" },
  { value: "urgent", label: "Urgent" },
  { value: "friendly", label: "Friendly" },
];

export const COUNT_OPTIONS: readonly SelectOption[] = [
  { value: "", label: "-- Select Number --" },
  { value: "1", label: "1 title" },
  { value: "2", label: "2 titles" },
  { value: "3", label: "3 titles" },
  { value: "4", label: "4 titles" },
  { value: "5", label: "5 titles" },
];

// Selects always start on a real (non-placeholder) option, so only the
// free-text Video Topic field needs required-field validation.
export const YOUTUBE_TITLE_FORM_INITIAL_VALUES: YoutubeTitleFormValues = {
  topic: "",
  category: "",
  tone: "",
  audience: "",
  keywords: "",
  count: "",
};

const MIN_TOPIC_LENGTH = 3;

export function validateYoutubeTitleForm(
  values: YoutubeTitleFormValues,
): FieldErrors<YoutubeTitleFormValues> {
  const errors: FieldErrors<YoutubeTitleFormValues> = {};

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

if (!values.count) {
  errors.count = "Please select the number of titles.";
}
  return errors;
}

const CURRENT_YEAR = new Date().getFullYear();

type TitleTemplate = (topic: string, keyword: string) => string;

// Title templates are shared across tone/category — each one reads as
// SEO-friendly and click-worthy regardless of tone, and the selected
// tone/category instead steer which subset gets picked (see
// pickTemplatesForTone below), so results still feel appropriate to
// the selection without needing a full template matrix.
const TITLE_TEMPLATES: TitleTemplate[] = [
  (topic) => `How I Learned ${topic} in 30 Days (Complete Beginner Guide)`,
  (topic, k) => `7 ${topic} Tricks Every${k ? ` ${k}` : ""} Creator Should Know`,
  (topic) => `Stop Making These ${topic} Mistakes in ${CURRENT_YEAR}`,
  (topic) => `The Fastest Way to Master ${topic}`,
  (topic) => `Why Most ${topic} Tutorials Don't Work`,
  (topic) => `${topic}: What Nobody Tells You`,
  (topic) => `I Tried ${topic} for a Week — Here's What Happened`,
  (topic, k) => `The Ultimate ${topic}${k ? ` ${k}` : ""} Guide for ${CURRENT_YEAR}`,
  (topic) => `${topic} Explained in 10 Minutes`,
  (topic) => `Is ${topic} Actually Worth It?`,
  (topic) => `The Truth About ${topic} No One Talks About`,
  (topic) => `${topic} for Beginners: Everything You Need to Know`,
];

const TONE_TEMPLATE_INDICES: Record<string, number[]> = {
  professional: [0, 7, 11, 3],
  curiosity: [4, 9, 10, 5],
  exciting: [1, 6, 2, 8],
  educational: [0, 7, 11, 8],
  bold: [2, 10, 9, 1],
};

const SIMULATED_GENERATION_DELAY_MS = 1100;

/**
 * simulateGenerateYoutubeTitles — Phase 6.3 stand-in for a real AI call.
 *
 * Resolves after a fixed delay with `count` distinct, SEO-friendly,
 * click-worthy titles. The selected tone picks an ordered subset of
 * the shared template pool so results feel appropriate to the
 * selection; if more titles are requested than templates are
 * available, later titles cycle through the pool again with a
 * trailing variant marker so every returned title stays unique.
 */
export function simulateGenerateYoutubeTitles(
  values: YoutubeTitleFormValues,
): Promise<string[]> {
  const topic = values.topic.trim();
  const keyword = values.keywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean)[0];
  const toneOrder =
    TONE_TEMPLATE_INDICES[values.tone] ?? TONE_TEMPLATE_INDICES.professional;
  const orderedTemplates = [
    ...toneOrder.map((index) => TITLE_TEMPLATES[index]),
    ...TITLE_TEMPLATES.filter((_, index) => !toneOrder.includes(index)),
  ];
  const requestedCount = Number.parseInt(values.count, 10) || 5;

  return new Promise((resolve) => {
    window.setTimeout(() => {
      const titles: string[] = [];
      for (let i = 0; i < requestedCount; i += 1) {
        const template = orderedTemplates[i % orderedTemplates.length];
        const cycle = Math.floor(i / orderedTemplates.length);
        const base = template(topic, keyword ?? "");
        titles.push(cycle > 0 ? `${base} (Part ${cycle + 1})` : base);
      }
      resolve(titles);
    }, SIMULATED_GENERATION_DELAY_MS);
  });
}
