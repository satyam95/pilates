"use client";

import { useState } from "react";
import { FaqPanel, Reveal, TextReveal, motion } from "./motion";
import { faqItems } from "@/data";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import WhySection from "@/components/WhySection";
import InstructorSection from "@/components/InstructorSection";
import VideoSection from "@/components/VideoSection";
import ClassSection from "@/components/ClassSection";
import ScheduleSection from "@/components/ScheduleSection";
import CommunityForm from "@/components/CommunityForm";
import TestimonialSection from "@/components/TestimonialSection";
import MembershipSection from "@/components/MembershipSection";

export default function Home() {
  const [openedFaq, setOpenedFaq] = useState<number | null>(0);

  const handleFaqToggle = (index: number) => {
    setOpenedFaq((prev) => (prev === index ? null : index));
  };

  return (
    <main>
      <Hero />
      <StatsSection />
      <WhySection />
      <InstructorSection />
      <VideoSection />
      <ClassSection />
      <ScheduleSection />
      <CommunityForm />
      <TestimonialSection />
      <MembershipSection />
      <section className="pt-15 pb-30">
        <div className="container mx-auto px-4 xl:px-0">
          <div className="space-y-20">
            <Reveal className="space-y-4">
              <div className="text-center text-base leading-150 text-black font-semibold">
                — FREQUENTLY ASKED QUESTIONS —
              </div>
              <TextReveal
                as="h3"
                text="Quick Answers for Curious Minds"
                className="text-center text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]"
              />
            </Reveal>
            <Reveal className="max-w-200 mx-auto space-y-12" delay={0.08}>
              <div className="space-y-0">
                {faqItems.map((faq, index) => (
                  <div key={faq.id} className="border-b border-grey/50">
                    <button
                      onClick={() => handleFaqToggle(index)}
                      className="w-full flex items-center justify-between gap-10 py-8 text-left cursor-pointer faq-trigger"
                    >
                      <div className="w-5 text-lg font-semibold">{faq.id}</div>

                      <div className="flex-1 text-lg font-semibold">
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
                      <p className="pl-15 pr-10 text-base leading-150 text-grey">
                        {faq.answer}
                      </p>
                    </FaqPanel>
                  </div>
                ))}
              </div>
              <div className="space-y-6">
                <div className="text-center text-center text-lg font-semibold leading-140">
                  Questions? We're Here to Help.
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-black px-20 py-4 rounded-full text-white text-base leading-150 font-semibold btn-interactive shimmer-btn">
                    LET US KNOW
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
