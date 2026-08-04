import type { SelectOption } from "@components/ui/Select";
import type { FieldErrors } from "@app-types/generator";

/**
 * Thumbnail Title Generator configuration.
 *
 * Mirrors captionGenerator.config.ts / hookGenerator.config.ts /
 * youtubeTitleGenerator.config.ts exactly in shape and intent —
 * everything specific to THIS tool (field options, defaults,
 * validation, mock generation) lives here, self-contained.
 */

export interface ThumbnailTitleFormValues extends Record<string, string> {
  topic: string;
  style: string;
  category: string;
  audience: string;
  keywords: string;
  count: string;
}

export const STYLE_OPTIONS: readonly SelectOption[] = [
    { value: "", label: "-- Select Thumbnail Style --" },

   { value: "curiosity", label: "Curiosity" },
  { value: "clickworthy", label: "Click-Worthy" },
  { value: "bold", label: "Bold" },
  { value: "minimal", label: "Minimal" },
  { value: "shocking", label: "Shocking" },
  { value: "emotional", label: "Emotional" },
  { value: "storytelling", label: "Storytelling" },
  { value: "question", label: "Question" },
  { value: "comparison", label: "Comparison" },
  { value: "number", label: "Number Based" },
  { value: "warning", label: "Warning" },
  { value: "challenge", label: "Challenge" },
  { value: "luxury", label: "Luxury" },
  { value: "funny", label: "Funny" },
  { value: "mystery", label: "Mystery" },
];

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
export const THUMBNAIL_TITLE_FORM_INITIAL_VALUES: ThumbnailTitleFormValues = {
  topic: "",
  style: "",
  category: "",
  audience: "",
  keywords: "",
  count: "", // "5"
};

const MIN_TOPIC_LENGTH = 3;

export function validateThumbnailTitleForm(
  values: ThumbnailTitleFormValues,
): FieldErrors<ThumbnailTitleFormValues> {
  const errors: FieldErrors<ThumbnailTitleFormValues> = {};

  if (values.topic.trim().length === 0) {
    errors.topic = "Tell us what the video is about.";
  } else if (values.topic.trim().length < MIN_TOPIC_LENGTH) {
    errors.topic = `Please enter at least ${MIN_TOPIC_LENGTH} characters.`;
  }
  if (!values.style) {
  errors.style = "Please select a thumbnail style.";
}

if (!values.category) {
  errors.category = "Please select a category.";
}

if (!values.count) {
  errors.count = "Please select the number of titles.";
}
  return errors;
}

// Thumbnail text stays short (2–6 words) and never embeds the full
// topic sentence — unlike titles/descriptions, thumbnail text is meant
// to be readable at a glance, so these templates lean on punchy,
// self-contained phrases. `keyword` (the first comma-separated
// keyword, if any) is woven in only where it still reads naturally.
type ThumbnailTemplate = (keyword: string) => string;

const CURIOSITY_TEMPLATES: ThumbnailTemplate[] = [
  () => "The Truth...",
  () => "Nobody Told You",
  () => "Wait For It",
  (k) => (k ? `The ${k} Secret` : "What Really Happened"),
  () => "You Won't Believe This",
];

const BOLD_TEMPLATES: ThumbnailTemplate[] = [
  () => "STOP Doing This",
  () => "Big Mistake!",
  () => "Do This Instead",
  (k) => (k ? `${k}. Period.` : "This Changes Everything"),
  () => "No More Excuses",
];

const SHOCKING_TEMPLATES: ThumbnailTemplate[] = [
  () => "Don't Click This",
  () => "This Is Insane",
  () => "I Can't Believe This",
  () => "Why It Failed",
  (k) => (k ? `${k} Gone Wrong` : "It All Went Wrong"),
];

const MINIMAL_TEMPLATES: ThumbnailTemplate[] = [
  () => "Before You Start",
  (k) => k || "The Basics",
  () => "Simple. Explained.",
  () => "Just This",
  () => "Less Is More",
];

const EMOTIONAL_TEMPLATES: ThumbnailTemplate[] = [
  () => "This Broke Me",
  () => "I Wasn't Ready",
  () => "Worth Every Tear",
  (k) => (k ? `My ${k} Journey` : "A Turning Point"),
  () => "Never Forget This",
];

const NUMBER_BASED_TEMPLATES: ThumbnailTemplate[] = [
  () => "$0 to $10K",
  () => "5 Things I Learned",
  () => "100% Worth It",
  () => "3 Mistakes to Avoid",
  () => "10x Your Results",
];

const TEMPLATES_BY_STYLE: Record<string, ThumbnailTemplate[]> = {
  curiosity: CURIOSITY_TEMPLATES,
  bold: BOLD_TEMPLATES,
  shocking: SHOCKING_TEMPLATES,
  minimal: MINIMAL_TEMPLATES,
  emotional: EMOTIONAL_TEMPLATES,
  "number-based": NUMBER_BASED_TEMPLATES,
};

const SIMULATED_GENERATION_DELAY_MS = 1100;

/**
 * simulateGenerateThumbnailTitles — Phase 6.3 stand-in for a real AI call.
 *
 * Resolves after a fixed delay with `count` distinct, short (2–6 word)
 * thumbnail text ideas drawn from the selected style's template pool.
 * If more titles are requested than a style has unique templates for,
 * later ones cycle through the pool again with a trailing variant
 * marker so every returned title stays unique.
 */
export function simulateGenerateThumbnailTitles(
  values: ThumbnailTitleFormValues,
): Promise<string[]> {
  const keyword = values.keywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean)[0];
  const templates = TEMPLATES_BY_STYLE[values.style] ?? CURIOSITY_TEMPLATES;
  const requestedCount = Number.parseInt(values.count, 10) || 5;

  return new Promise((resolve) => {
    window.setTimeout(() => {
      const titles: string[] = [];
      for (let i = 0; i < requestedCount; i += 1) {
        const template = templates[i % templates.length];
        const cycle = Math.floor(i / templates.length);
        const base = template(keyword ?? "");
        titles.push(cycle > 0 ? `${base} #${cycle + 1}` : base);
      }
      resolve(titles);
    }, SIMULATED_GENERATION_DELAY_MS);
  });
}
