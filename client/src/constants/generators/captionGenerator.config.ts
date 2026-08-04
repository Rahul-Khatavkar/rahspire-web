import type { SelectOption } from "@components/ui/Select";
import type { FieldErrors } from "@app-types/generator";

/**
 * Caption Generator configuration.
 *
 * Everything specific to THIS tool — its field options, default
 * values, validation rule, and (for now) mock generation — lives in
 * one file. The page component wires this into the shared
 * `useGeneratorForm` hook and shared field/layout components; nothing
 * about the caption generator's specifics leaks into those shared
 * pieces. A future title/hook/description generator gets its own file
 * exactly like this one, next to it.
 */

export interface CaptionFormValues extends Record<string, string> {
  topic: string;
  platform: string;
  tone: string;
  audience: string;
  keywords: string;
  length: string;
  cta: string;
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

export const TONE_OPTIONS: readonly SelectOption[] = [
  { value: "", label: "-- Select Tone --" },

  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "friendly", label: "Friendly" },
  { value: "funny", label: "Funny" },
  { value: "witty", label: "Witty" },
  { value: "inspirational", label: "Inspirational" },
  { value: "motivational", label: "Motivational" },
  { value: "educational", label: "Educational" },
  { value: "persuasive", label: "Persuasive" },
  { value: "promotional", label: "Promotional" },
  { value: "luxury", label: "Luxury" },
  { value: "minimal", label: "Minimal" },
  { value: "bold", label: "Bold" },
  { value: "confident", label: "Confident" },
  { value: "emotional", label: "Emotional" },
  { value: "storytelling", label: "Storytelling" },
  { value: "sarcastic", label: "Sarcastic" },
  { value: "playful", label: "Playful" },
];

export const LENGTH_OPTIONS: readonly SelectOption[] = [
  { value: "", label: "-- Select Length --" },
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "long", label: "Long" },
];

// Selects always start on a real (non-placeholder) option, so only the
// free-text Content Topic field needs required-field validation — the
// rest can never be left in an invalid "unselected" state.
export const CAPTION_FORM_INITIAL_VALUES: CaptionFormValues = {
  topic: "",
  platform: "",
  tone: "",
  audience: "",
  keywords: "",
  length: "", 
  cta: "",
};

const MIN_TOPIC_LENGTH = 3;

export function validateCaptionForm(
  values: CaptionFormValues,
): FieldErrors<CaptionFormValues> {
  const errors: FieldErrors<CaptionFormValues> = {};

  if (values.topic.trim().length === 0) {
    errors.topic = "Tell us what the caption is about.";
  } else if (values.topic.trim().length < MIN_TOPIC_LENGTH) {
    errors.topic = `Please enter at least ${MIN_TOPIC_LENGTH} characters.`;
  }

  if (!values.platform) {
    errors.platform = "Please select a platform.";
  }

  if (!values.tone) {
    errors.tone = "Please select a tone.";
  }

  if (!values.length) {
    errors.length = "Please select a caption length.";
  }

  return errors;
}

function optionLabel(options: readonly SelectOption[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

const CAPTION_TEMPLATES: Array<
  (values: CaptionFormValues, toneLabel: string, platformLabel: string) => string
> = [
  (values, toneLabel) => {
    const keywordPhrase = values.keywords.trim()
      ? ` ${values.keywords
          .split(",")
          .map((k) => `#${k.trim().replace(/\s+/g, "")}`)
          .filter(Boolean)
          .join(" ")}`
      : "";
    const ctaPhrase = values.cta.trim() ? ` ${values.cta.trim()}` : "";
    return `${values.topic.trim()} — here's the ${toneLabel.toLowerCase()} take you came for.${ctaPhrase}${keywordPhrase}`;
  },
  (values, toneLabel, platformLabel) => {
    const audiencePhrase = values.audience.trim() ? ` for ${values.audience.trim()}` : "";
    return `A ${toneLabel.toLowerCase()} moment${audiencePhrase} on ${platformLabel}: ${values.topic.trim()}. ${
      values.cta.trim() || "Let us know what you think."
    }`;
  },
  
];

const SIMULATED_GENERATION_DELAY_MS = 1100;

/**
 * simulateGenerateCaptions — Phase 5 stand-in for a real AI call.
 *
 * Resolves after a fixed delay with three mock captions built from the
 * form's own values, so the UI feels responsive to input during
 * development without any backend or AI Service Layer wiring. This is
 * the ONLY function that will need to change when real generation is
 * connected — everything upstream (the hook, the form, the output UI)
 * already expects exactly this shape: `Promise<string[]>`.
 */
export function simulateGenerateCaptions(values: CaptionFormValues): Promise<string[]> {
  const toneLabel = optionLabel(TONE_OPTIONS, values.tone);
  const platformLabel = optionLabel(PLATFORM_OPTIONS, values.platform);

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        CAPTION_TEMPLATES.map((template) => template(values, toneLabel, platformLabel)),
      );
    }, SIMULATED_GENERATION_DELAY_MS);
  });
}
