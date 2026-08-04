import { useState } from "react";
import { FAQS } from "@constants/faq";
import { FAQItem } from "@components/home/FAQItem";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  function handleToggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 mx-auto w-full max-w-6xl px-6 lg:px-8"
    >
      <h2
        id="faq-heading"
        className="text-center text-3xl font-bold text-content-primary sm:text-4xl"
      >
        FAQs
      </h2>

      <div className="mx-auto mt-12 flex w-full max-w-[800px] flex-col gap-5">
        {FAQS.map((faq) => (
          <FAQItem
            key={faq.id}
            question={faq.question}
            answer={faq.answer}
            isOpen={openId === faq.id}
            onToggle={() => handleToggle(faq.id)}
          />
        ))}
      </div>
    </section>
  );
}