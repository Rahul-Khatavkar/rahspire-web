/**
 * FAQ data for the homepage's FAQ section. Data only — FAQItem renders
 * each entry, mirroring the same data/component split used by every
 * other homepage section.
 */

export interface FAQEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: readonly FAQEntry[] = [
  {
    id: "free-to-use",
    question: "Is Rahspire really free to use?",
    answer:
      "Yes. Rahspire is completely free to use — no credit card, no hidden fees. Just open a tool and start generating.",
  },
  {
    id: "commercial-use",
    question: "Can I use the generated content commercially?",
    answer:
      "Yes. Anything you generate with Rahspire is yours to use however you like, including commercial and client work.",
  },
  {
    id: "account-required",
    question: "Do I need to create an account?",
    answer:
      "No. Rahspire works entirely without login or signup — just pick a tool and start creating right away.",
  },
  {
    id: "accuracy",
    question: "How accurate are the AI-generated results?",
    answer:
      "Results are generated using Google's Gemini AI and are designed to be a strong starting point. We recommend reviewing and personalizing the output before publishing.",
  },
  {
    id: "ai-model",
    question: "Which AI model is used?",
    answer: "Rahspire is powered by Google Gemini AI.",
  },
  {
    id: "more-tools",
    question: "Will more AI tools be added?",
    answer:
      "Yes! We're actively working on new tools for creators — stay tuned for updates.",
  },
];
