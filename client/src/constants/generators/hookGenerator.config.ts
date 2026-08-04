import type { SelectOption } from "@components/ui/Select";
import type { FieldErrors } from "@app-types/generator";

/**
 * Hook Generator configuration.
 *
 * Mirrors captionGenerator.config.ts exactly in shape and intent —
 * everything specific to THIS tool (field options, defaults,
 * validation, mock generation) lives here, self-contained, so this
 * file never needs to import from a sibling tool's config.
 */

export interface HookFormValues extends Record<string, string> {
  topic: string;
  platform: string;
  style: string;
  audience: string;
  keywords: string;
  count: string;
}

export const PLATFORM_OPTIONS: readonly SelectOption[] = [
  { value: "", label: "-- Select Platform --" },

  { value: "instagram", label: "Instagram" },
  { value: "facebook", label: "Facebook" },
  { value: "x", label: "X (Twitter)" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "threads", label: "Threads" },
  { value: "pinterest", label: "Pinterest" },
  { value: "reddit", label: "Reddit" },
  { value: "discord", label: "Discord" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "telegram", label: "Telegram" },
  { value: "blog", label: "Blog / Website" },
];

export const STYLE_OPTIONS: readonly SelectOption[] = [
    { value: "", label: "-- Select Hook Style --" },
   { value: "question", label: "Question" },
  { value: "controversial", label: "Controversial" },
  { value: "curiosity", label: "Curiosity" },
  { value: "fear", label: "Fear of Missing Out" },
  { value: "storytelling", label: "Storytelling" },
  { value: "list", label: "Listicle" },
  { value: "fact", label: "Shocking Fact" },
  { value: "problem", label: "Problem → Solution" },
  { value: "challenge", label: "Challenge" },
  { value: "mistake", label: "Common Mistake" },
  { value: "warning", label: "Warning" },
  { value: "secret", label: "Secret / Hidden Trick" },
  { value: "beforeafter", label: "Before & After" },
  { value: "statistic", label: "Statistics" },
  { value: "comparison", label: "Comparison" },
  { value: "bold", label: "Bold Statement" },
];

export const COUNT_OPTIONS: readonly SelectOption[] = [
   { value: "", label: "-- Select Number of Hooks --" },
  { value: "1", label: "1 hooks" },
  { value: "2", label: "2 hooks" },
  { value: "3", label: "3 hooks" },
  { value: "4", label: "4 hooks" },
  { value: "5", label: "5 hooks" },
];

// Selects always start on a real (non-placeholder) option, so only the
// free-text Hook Topic field needs required-field validation.
export const HOOK_FORM_INITIAL_VALUES: HookFormValues = {
  topic: "",
  platform: "",
  style: "",
  audience: "",
  keywords: "",
  count: "", // "5"
};

const MIN_TOPIC_LENGTH = 3;

export function validateHookForm(values: HookFormValues): FieldErrors<HookFormValues> {
  const errors: FieldErrors<HookFormValues> = {};

  if (values.topic.trim().length === 0) {
    errors.topic = "Tell us what the hook is about.";
  } else if (values.topic.trim().length < MIN_TOPIC_LENGTH) {
    errors.topic = `Please enter at least ${MIN_TOPIC_LENGTH} characters.`;
  }
  if (!values.platform) {
  errors.platform = "Please select a platform.";
}

if (!values.style) {
  errors.style = "Please select a hook style.";
}

if (!values.count) {
  errors.count = "Please select the number of hooks.";
}

  return errors;
}

const STYLE_TEMPLATES: Record<
  string,
  Array<(topic: string, keywordPhrase: string, audiencePhrase: string) => string>
> = {
  question: [
    (topic) => `What if ${topic} changed everything you thought you knew?`,
    (topic, k) => `Ever wondered why ${topic}${k} actually works?`,
    (topic, k, a) => `Is ${topic} the one thing${a} has been missing${k}?`,
  ],
  "bold-statement": [
    (topic) => `${topic} isn't optional anymore — it's the new baseline.`,
    (topic, k) => `Stop ignoring ${topic}${k}. It's costing you more than you think.`,
    (topic, a) => `${topic} will change how${a} thinks, full stop.`,
  ],
  statistic: [
    (topic) => `9 out of 10 people get ${topic} completely wrong.`,
    (topic, k) => `This one shift in ${topic}${k} doubled our results.`,
    (topic) => `The numbers on ${topic} are not what you'd expect.`,
  ],
  story: [
    (topic) => `I almost gave up on ${topic} — until this happened.`,
    (topic, a) => `${a || "Someone"} tried ${topic} for 30 days. Here's what changed.`,
    (topic, k) => `It started with ${topic}${k}, and it didn't go how I planned.`,
  ],
  controversial: [
    (topic) => `Unpopular opinion: ${topic} is overrated.`,
    (topic, k) => `Everyone's doing ${topic}${k} wrong, and no one's saying it.`,
    (topic) => `${topic} won't save you. Here's what actually will.`,
  ],
};

const SIMULATED_GENERATION_DELAY_MS = 1000;

/**
 * simulateGenerateHooks — Phase 6.1 stand-in for a real AI call.
 *
 * Resolves after a fixed delay with `count` distinct hooks built from
 * the form's own values and the selected style's template pool,
 * cycling (with a light variation suffix) if more hooks are requested
 * than a style has unique templates for.
 */
export function simulateGenerateHooks(values: HookFormValues): Promise<string[]> {
  const topic = values.topic.trim();
  const keywordPhrase = values.keywords.trim()
    ? ` (think ${values.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
        .join(", ")})`
    : "";
  const audiencePhrase = values.audience.trim();
  const templates = STYLE_TEMPLATES[values.style] ?? STYLE_TEMPLATES.question;
  const count = Number.parseInt(values.count, 10) || 5;

  return new Promise((resolve) => {
    window.setTimeout(() => {
      const hooks = Array.from({ length: count }, (_, index) => {
        const template = templates[index % templates.length];
        const base = template(topic, keywordPhrase, audiencePhrase);
        const variant = Math.floor(index / templates.length);
        return variant > 0 ? `${base} (take ${variant + 1})` : base;
      });
      resolve(hooks);
    }, SIMULATED_GENERATION_DELAY_MS);
  });
}
