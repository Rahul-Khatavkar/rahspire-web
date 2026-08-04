/**
 * Step data for the homepage's "How It Works" section. Data only —
 * the icon glyph for each id lives in StepIcon.tsx, mirroring the same
 * split already used for tools, platforms, and Why Choose features.
 */

export type StepId = "choose-tool" | "enter-topic" | "copy-use";

export interface Step {
  id: StepId;
  number: number;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: readonly Step[] = [
  {
    id: "choose-tool",
    number: 1,
    title: "Choose a Tool",
    description: "Select the AI tool you want to use.",
  },
  {
    id: "enter-topic",
    number: 2,
    title: "Enter Your Topic",
    description: "Enter your topic, keywords or prompt.",
  },
  {
    id: "copy-use",
    number: 3,
    title: "Copy & Use",
    description: "Copy the generated result and publish it.",
  },
];
