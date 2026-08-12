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
  THUMBNAIL_TITLE_FORM_INITIAL_VALUES,
  STYLE_OPTIONS,
  CATEGORY_OPTIONS,
  COUNT_OPTIONS,
  validateThumbnailTitleForm,
  type ThumbnailTitleFormValues,
} from "@constants/generators/thumbnailTitleGenerator.config";

/**
 * ThumbnailTitleGeneratorPage — Phase 6.3.
 *
 * Reuses the Phase 5 generator architecture exactly as-is: the same
 * GeneratorLayout, GeneratorHeader, GeneratorForm, GeneratorOutput, and
 * useGeneratorForm hook that power every other generator page. Only
 * this file's field arrangement and thumbnailTitleGenerator.config.ts
 * are new — no shared component was modified, and Caption Generator,
 * Hook Generator, and YouTube Title Generator were not touched.
 *
 * No AI integration yet: `simulateGenerateThumbnailTitles` resolves
 * with mock text after a fixed delay.
 */

const tool = getToolById("thumbnail-title-generator")!;

export function ThumbnailTitleGeneratorPage() {
  const generateThumbnailTitles = useCallback(
  async (values: ThumbnailTitleFormValues) => {
    const result = await generateContent({
      toolId: "thumbnail-title-generator",
      input: values.topic,
      options: {
        style: values.style,
        category: values.category,
        audience: values.audience,
        keywords: values.keywords,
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
  } = useGeneratorForm<ThumbnailTitleFormValues>({
    initialValues: THUMBNAIL_TITLE_FORM_INITIAL_VALUES,
    validate: validateThumbnailTitleForm,
    simulateGenerate:  generateThumbnailTitles,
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
  const handleStyleChange = useCallback(
    (value: string) => setField("style", value),
    [setField],
  );
  const handleCategoryChange = useCallback(
    (value: string) => setField("category", value),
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
              placeholder="e.g. Going from $0 to $10K freelancing"
              hint="What is this video about? A sentence or two is enough."
              error={errors.topic}
              rows={3}
            />
          </div>

          <SelectField
            id="style"
            label="Thumbnail Style"
            required
            value={values.style}
            onChange={handleStyleChange}
            options={STYLE_OPTIONS}
          />

          <SelectField
            id="category"
            label="Category"
            required
            value={values.category}
            onChange={handleCategoryChange}
            options={CATEGORY_OPTIONS}
          />

          <TextField
            id="audience"
            label="Target Audience"
            value={values.audience}
            onChange={handleAudienceChange}
            placeholder="e.g. Aspiring freelancers"
            hint="Optional — who is this video speaking to?"
          />

          <TextField
            id="keywords"
            label="Keywords"
            value={values.keywords}
            onChange={handleKeywordsChange}
            placeholder="e.g. freelancing, income, growth"
            hint="Optional — comma-separated"
          />

          <SelectField
            id="count"
            label="Number of Thumbnail Titles"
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
          emptyTitle="Your thumbnail titles will appear here"
          emptyDescription="Fill in a topic above and select Generate to see your thumbnail text options."
          loadingLabel="Generating your thumbnail titles\u2026"
        />
      }
    />
  );
}
