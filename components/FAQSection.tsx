"use client";

import { FaqPanel, Reveal, TextReveal, motion } from "@/app/motion";
import { faqItems } from "@/data";
import { useState } from "react";

const FAQSection = () => {
  const [openedFaq, setOpenedFaq] = useState<number | null>(0);

  const handleFaqToggle = (index: number) => {
    setOpenedFaq((prev) => (prev === index ? null : index));
  };
  return (
    <section className="pt-8 md:pt-15 pb-16 md:pb-30">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-10 md:space-y-20">
          <Reveal className="space-y-2 md:space-y-4">
            <div className="text-center text-xs md:text-base leading-150 text-black font-semibold">
              — FREQUENTLY ASKED QUESTIONS —
            </div>
            <TextReveal
              as="h3"
              text="Quick Answers for Curious Minds"
              className="text-center text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]"
            />
          </Reveal>
          <Reveal className="max-w-200 mx-auto space-y-12" delay={0.08}>
            <div className="space-y-0">
              {faqItems.map((faq, index) => (
                <div key={faq.id} className="border-b border-grey/50">
                  <button
                    onClick={() => handleFaqToggle(index)}
                    className="w-full flex items-start justify-between gap-10 py-6 md:py-8 text-left cursor-pointer faq-trigger"
                  >
                    <div className="w-5 text-base md:text-lg font-semibold">{faq.id}</div>

                    <div className="flex-1 text-base md:text-lg font-semibold">
                      {faq.question}
                    </div>

                    <motion.div
                      animate={{ rotate: openedFaq === index ? 180 : 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-grey"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </motion.div>
                  </button>

                  <FaqPanel isOpen={openedFaq === index}>
                    <p className="pl-15 pr-10 text-sm md:text-base leading-150 text-grey">
                      {faq.answer}
                    </p>
                  </FaqPanel>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="text-center text-center text-sm md:text-lg font-semibold leading-140">
                Questions? We're Here to Help.
              </div>
              <div className="flex items-center justify-center">
                <div className="bg-black px-16 md:px-20 py-3 md:py-4 rounded-full text-white text-xs md:text-base leading-150 font-semibold btn-interactive shimmer-btn">
                  LET US KNOW
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
