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
  CAPTION_FORM_INITIAL_VALUES,
  PLATFORM_OPTIONS,
  TONE_OPTIONS,
  LENGTH_OPTIONS,
  validateCaptionForm,
  type CaptionFormValues,
} from "@constants/generators/captionGenerator.config";

/**
 * CaptionGeneratorPage — Phase 5.
 *
 * This is the first fully implemented generator, and it is written to
 * double as the reusable TEMPLATE for every generator that follows
 * (Hook, YouTube Title, Thumbnail Title, YouTube Description). Notice
 * what does and doesn't live in this file:
 *
 *   - Shared, reused as-is: GeneratorLayout, GeneratorHeader,
 *     GeneratorForm, GeneratorOutput, and every field component
 *     (TextField, TextAreaField, SelectField) — none of these know
 *     anything about captions specifically.
 *   - Reused as-is: `useGeneratorForm`, the generic state hook.
 *   - Specific to this tool only: the field values/options/validation/
 *     mock-generation in `captionGenerator.config.ts`, and the field
 *     layout below (which fields, in what order, with what labels).
 *
 * A future generator page is expected to look almost identical to this
 * file, with its own config import and its own field arrangement — not
 * a new layout, form, or output implementation.
 *
 * No AI integration yet: `simulateGenerateCaptions` resolves with mock
 * text after a fixed delay. Swapping in the real AI Service Layer later
 * only touches that one function.
 */

const tool = getToolById("caption-generator")!;

export function CaptionGeneratorPage() {
  const generateCaptions = useCallback(
    async (values: CaptionFormValues) => {
      const result = await generateContent({
        toolId: "caption-generator",
        input: values.topic,
        options: {
          platform: values.platform,
          tone: values.tone,
          audience: values.audience,
          keywords: values.keywords,
          length: values.length,
          cta: values.cta,
          outputCount: "2",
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
  } = useGeneratorForm({
    initialValues: CAPTION_FORM_INITIAL_VALUES,
    validate: validateCaptionForm,
    simulateGenerate: generateCaptions,
  });

  // Stable callbacks passed down to memo-friendly leaf components
  // (GeneratorForm's Button, GeneratorOutput's retry) so re-renders
  // stay cheap as more generators/fields are added later.
  const handleSubmit = useCallback(() => {
    void generate();
  }, [generate]);

  const handleRetry = useCallback(() => {
    void generate();
  }, [generate]);

  // One stable onChange per field. TextField/TextAreaField/SelectField
  // are each wrapped in React.memo, which only prevents a re-render if
  // ALL of a field's props — including onChange — are referentially
  // stable across renders. Since `setField` itself is already stable
  // (see useGeneratorForm), each of these only needs to be created
  // once per mount, not once per keystroke.
  const handleTopicChange = useCallback(
    (value: string) => setField("topic", value),
    [setField],
  );
  const handlePlatformChange = useCallback(
    (value: string) => setField("platform", value),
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
  const handleLengthChange = useCallback(
    (value: string) => setField("length", value),
    [setField],
  );
  const handleCtaChange = useCallback(
    (value: string) => setField("cta", value),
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
              label="Content Topic"
              required
              value={values.topic}
              onChange={handleTopicChange}
              placeholder="e.g. Launching our new eco-friendly water bottle"
              hint="What is this caption for? A sentence or two is enough."
              error={errors.topic}
              rows={3}
            />
          </div>

          <SelectField
            id="platform"
            label="Platform"
             required
            value={values.platform}
            onChange={handlePlatformChange}
            options={PLATFORM_OPTIONS}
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
            label="Audience"
            value={values.audience}
            onChange={handleAudienceChange}
            placeholder="e.g. First-time homebuyers"
            hint="Optional — who is this caption speaking to?"
          />

          <TextField
            id="keywords"
            label="Keywords"
            value={values.keywords}
            onChange={handleKeywordsChange}
            placeholder="e.g. sustainability, reusable, eco"
            hint="Optional — comma-separated"
          />

          <SelectField
            id="length"
            label="Caption Length"
            required
            value={values.length}
            onChange={handleLengthChange}
            options={LENGTH_OPTIONS}
          />

          <TextField
            id="cta"
            label="Call to Action"
            value={values.cta}
            onChange={handleCtaChange}
            placeholder="e.g. Shop the link in bio"
            hint="Optional"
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
          emptyTitle="Your captions will appear here"
          emptyDescription="Fill in a topic above and select Generate to see three caption options."
          loadingLabel="Generating your captions\u2026"
        />
      }
    />
  );
}
