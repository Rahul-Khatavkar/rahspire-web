import { useCallback } from "react";
import {
  GeneratorLayout,
  GeneratorHeader,
  GeneratorForm,
  GeneratorOutput,
  TextAreaField,
  TextField,
  SelectField,
} from "@components/generator";
import { useGeneratorForm } from "@hooks/useGeneratorForm";
import { generateContent } from "@services/ai/aiService";
import { getToolById } from "@constants/tools";
import {
  YOUTUBE_DESCRIPTION_FORM_INITIAL_VALUES,
  CATEGORY_OPTIONS,
  TONE_OPTIONS,
  INCLUDE_CTA_OPTIONS,
  validateYoutubeDescriptionForm,
  type YoutubeDescriptionFormValues,
} from "@constants/generators/youtubeDescriptionGenerator.config";

/**
 * YouTubeDescriptionGeneratorPage — Phase 6.4.
 *
 * Reuses the Phase 5 generator architecture exactly as-is: the same
 * GeneratorLayout, GeneratorHeader, GeneratorForm, GeneratorOutput, and
 * useGeneratorForm hook that power every other generator page. Only
 * this file's field arrangement and
 * youtubeDescriptionGenerator.config.ts are new — no shared component
 * was modified, and no previous generator was touched.
 *
 * No AI integration yet: `simulateGenerateYoutubeDescription` resolves
 * with mock text after a fixed delay.
 */

const tool = getToolById("youtube-description-generator")!;

export function YouTubeDescriptionGeneratorPage() {
  const generateYoutubeDescription = useCallback(
  async (values: YoutubeDescriptionFormValues) => {
    const result = await generateContent({
      toolId: "youtube-description-generator",
      input: values.topic,
      options: {
        category: values.category,
        tone: values.tone,
        audience: values.audience,
        keywords: values.keywords,
        includeCta: values.includeCta,
        outputCount: "1",
      },
    });

    if (result.status === "error") {
      throw new Error(result.message);
    }

    return result.outputs;
  },
  [],
);

  const {
    values,
    errors,
    status,
    outputs,
    errorMessage,
    isValid,
    setField,
    generate,
    clearOutput,
  } = useGeneratorForm<YoutubeDescriptionFormValues>({
    initialValues: YOUTUBE_DESCRIPTION_FORM_INITIAL_VALUES,
    validate: validateYoutubeDescriptionForm,
    simulateGenerate:  generateYoutubeDescription,
  });

  const handleSubmit = useCallback(() => {
    void generate();
  }, [generate]);

  const handleRetry = useCallback(() => {
    void generate();
  }, [generate]);

  const handleTopicChange = useCallback(
    (value: string) => setField("topic", value),
    [setField],
  );
  const handleCategoryChange = useCallback(
    (value: string) => setField("category", value),
    [setField],
  );
  const handleToneChange = useCallback(
    (value: string) => setField("tone", value),
    [setField],
  );
  const handleAudienceChange = useCallback(
    (value: string) => setField("audience", value),
    [setField],
  );
  const handleKeywordsChange = useCallback(
    (value: string) => setField("keywords", value),
    [setField],
  );
  const handleIncludeCtaChange = useCallback(
    (value: string) => setField("includeCta", value),
    [setField],
  );

  return (
    <GeneratorLayout
      header={<GeneratorHeader title={tool.name} description={tool.description} />}
      form={
        <GeneratorForm
          onSubmit={handleSubmit}
          isSubmitDisabled={!isValid}
          isSubmitting={status === "loading"}
        >
          <div className="sm:col-span-2">
            <TextAreaField
              id="topic"
              label="Video Topic"
              required
              value={values.topic}
              onChange={handleTopicChange}
              placeholder="e.g. Learning React as a complete beginner"
              hint="What is this video about? A sentence or two is enough."
              error={errors.topic}
              rows={3}
            />
          </div>

          <SelectField
            id="category"
            label="Category"
            required
            value={values.category}
            onChange={handleCategoryChange}
            options={CATEGORY_OPTIONS}
          />

          <SelectField
            id="tone"
            label="Tone"
            required
            value={values.tone}
            onChange={handleToneChange}
            options={TONE_OPTIONS}
          />

          <TextField
            id="audience"
            label="Target Audience"
            value={values.audience}
            onChange={handleAudienceChange}
            placeholder="e.g. Complete beginners"
            hint="Optional — who is this video speaking to?"
          />

          <TextField
            id="keywords"
            label="Keywords"
            value={values.keywords}
            onChange={handleKeywordsChange}
            placeholder="e.g. react, javascript, web development"
            hint="Optional — comma-separated"
          />

          <SelectField
            id="includeCta"
            label="Include Call To Action"
            required
            value={values.includeCta}
            onChange={handleIncludeCtaChange}
            options={INCLUDE_CTA_OPTIONS}
          />
        </GeneratorForm>
      }
      output={
        <GeneratorOutput
          status={status}
          outputs={outputs}
          errorMessage={errorMessage}
          onRetry={handleRetry}
          onClear={clearOutput}
          emptyTitle="Your description will appear here"
          emptyDescription="Fill in a topic above and select Generate to see your description."
          loadingLabel="Generating your description\u2026"
        />
      }
    />
  );
}
