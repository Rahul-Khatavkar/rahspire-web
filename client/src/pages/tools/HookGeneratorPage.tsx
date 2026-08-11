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
  HOOK_FORM_INITIAL_VALUES,
  PLATFORM_OPTIONS,
  STYLE_OPTIONS,
  COUNT_OPTIONS,
  validateHookForm,
  type HookFormValues,
} from "@constants/generators/hookGenerator.config";

/**
 * HookGeneratorPage — Phase 6.1.
 *
 * Reuses the Phase 5 generator architecture exactly as-is: the same
 * GeneratorLayout, GeneratorHeader, GeneratorForm, GeneratorOutput, and
 * useGeneratorForm hook that power CaptionGeneratorPage. Only this
 * file's field arrangement and hookGenerator.config.ts are new — no
 * shared component was modified.
 *
 * No AI integration yet: `simulateGenerateHooks` resolves with mock
 * text after a fixed delay.
 */

const tool = getToolById("hook-generator")!;

export function HookGeneratorPage() {
    const generateHooks = useCallback(
    async (values: HookFormValues) => {
      const result = await generateContent({
        toolId: "hook-generator",
        input: values.topic,
        options: {
          platform: values.platform,
          style: values.style,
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
  } = useGeneratorForm<HookFormValues>({
    initialValues: HOOK_FORM_INITIAL_VALUES,
    validate: validateHookForm,
    simulateGenerate: generateHooks,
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
  const handlePlatformChange = useCallback(
    (value: string) => setField("platform", value),
    [setField],
  );
  const handleStyleChange = useCallback(
    (value: string) => setField("style", value),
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
              label="Hook Topic"
              required
              value={values.topic}
              onChange={handleTopicChange}
              placeholder="e.g. Why most morning routines fail by 10am"
              hint="What is this hook for? A sentence or two is enough."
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
            id="style"
            label="Hook Style"
            required
            value={values.style}
            onChange={handleStyleChange}
            options={STYLE_OPTIONS}
          />

          <TextField
            id="audience"
            label="Target Audience"
            value={values.audience}
            onChange={handleAudienceChange}
            placeholder="e.g. New freelancers"
            hint="Optional — who is this hook speaking to?"
          />

          <TextField
            id="keywords"
            label="Keywords"
            value={values.keywords}
            onChange={handleKeywordsChange}
            placeholder="e.g. productivity, mindset, focus"
            hint="Optional — comma-separated"
          />

          <SelectField
            id="count"
            label="Number of Hooks"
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
          emptyTitle="Your hooks will appear here"
          emptyDescription="Fill in a topic above and select Generate to see your hook options."
          loadingLabel="Generating your hooks\u2026"
        />
      }
    />
  );
}
