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
  YOUTUBE_TITLE_FORM_INITIAL_VALUES,
  CATEGORY_OPTIONS,
  TONE_OPTIONS,
  COUNT_OPTIONS,
  validateYoutubeTitleForm,
  type YoutubeTitleFormValues,
} from "@constants/generators/youtubeTitleGenerator.config";

/**
 * YouTubeTitleGeneratorPage — Phase 6.2.
 *
 * Reuses the Phase 5 generator architecture exactly as-is: the same
 * GeneratorLayout, GeneratorHeader, GeneratorForm, GeneratorOutput, and
 * useGeneratorForm hook that power CaptionGeneratorPage and
 * HookGeneratorPage. Only this file's field arrangement and
 * youtubeTitleGenerator.config.ts are new — no shared component was
 * modified, and neither Caption nor Hook Generator were touched.
 *
 * No AI integration yet: `simulateGenerateYoutubeTitles` resolves with
 * mock text after a fixed delay.
 */

const tool = getToolById("youtube-title-generator")!;

export function YouTubeTitleGeneratorPage() {
    const generateYoutubeTitles = useCallback(
    async (values: YoutubeTitleFormValues) => {
      const result = await generateContent({
        toolId: "youtube-title-generator",
        input: values.topic,
        options: {
          category: values.category,
          tone: values.tone,
          audience: values.audience,
          keywords: values.keywords,
          count: values.count,
          outputCount: values.count,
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
  } = useGeneratorForm<YoutubeTitleFormValues>({
    initialValues: YOUTUBE_TITLE_FORM_INITIAL_VALUES,
    validate: validateYoutubeTitleForm,
    simulateGenerate: generateYoutubeTitles,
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
  const handleCountChange = useCallback(
    (value: string) => setField("count", value),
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
            id="count"
            label="Number of Titles"
            required
            value={values.count}
            onChange={handleCountChange}
            options={COUNT_OPTIONS}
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
          emptyTitle="Your titles will appear here"
          emptyDescription="Fill in a topic above and select Generate to see your title options."
          loadingLabel="Generating your titles\u2026"
        />
      }
    />
  );
}
