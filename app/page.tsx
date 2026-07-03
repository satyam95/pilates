"use client";

import { useState } from "react";
import {
  FaqPanel,
  Reveal,
  RevealItem,
  RevealStagger,
  TextReveal,
  motion,
} from "./motion";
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
      <section className="py-15">
        <div className="container mx-auto px-4 xl:px-0">
          <div className="space-y-20">
            <Reveal className="space-y-4">
              <div className="text-center text-base leading-150 text-black font-semibold">
                — MEMBERSHIP —
              </div>
              <div className="space-y-2">
                <TextReveal
                  as="h3"
                  text="Join the Movement, Feel the Change"
                  className="text-center text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]"
                />
                <p className="text-center font-light text-base leading-150 text-grey">
                  Flexible options to support your wellness journey.
                </p>
              </div>
            </Reveal>
            <Reveal className="space-y-12" delay={0.08}>
              <div className="flex items-center justify-center gap-3">
                <div className="font-semibold text-base leading-150 text-black">
                  Monthly
                </div>
                <div className="border border-black w-12 px-1 py-[3px] rounded-full cursor-pointer btn-interactive">
                  <div className="h-2.5 w-5 bg-black rounded-full" />
                </div>
                <div className="font-light text-base leading-150 text-black">
                  Anually
                </div>
              </div>
              <div className="bg-primary py-6 px-4 rounded-2xl">
                <RevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <RevealItem
                    variant="scale"
                    className="p-6 rounded-2xl card-lift"
                  >
                    <div className="space-y-10">
                      <div className="space-y-6">
                        <div className="text-black text-lg leading-140 font-semibold">
                          Basic Plan
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-end gap-1">
                            <div className="text-black text-[32px] leading-140">
                              $49
                            </div>
                            <div className="text-grey text-sm leading-150 font-light mb-1">
                              /month
                            </div>
                          </div>
                          <p className="text-grey text-sm leading-150 font-light">
                            Perfect for beginners joining 2 classes weekly.
                          </p>
                        </div>
                      </div>
                      <div className="border-t border-grey py-10">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-black flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-black text-sm leading-150 font-light">
                              Access to group classes
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-black flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-black text-sm leading-150 font-light">
                              Studio equipment included
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-black flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-black text-sm leading-150 font-light">
                              Flexible class scheduling
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-black py-4 border border-black text-center rounded-full text-sm lg:text-base leading-150 font-semibold btn-interactive shimmer-btn">
                      CHOOSE YOUR PLAN
                    </div>
                  </RevealItem>
                  <RevealItem
                    variant="scale"
                    className="p-6 bg-black rounded-2xl card-lift"
                  >
                    <div className="space-y-10">
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="text-white text-lg leading-140 font-semibold">
                            Standard Plan
                          </div>
                          <div className="text-primary text-[10px] leading-150 font-light py-1 px-2 border-[0.4px] border-primary rounded-full">
                            MOST POPULAR
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-end gap-1">
                            <div className="text-white text-[32px] leading-140">
                              $79
                            </div>
                            <div className="text-grey text-sm leading-150 font-light mb-1">
                              /month
                            </div>
                          </div>
                          <p className="text-grey text-sm leading-150 font-light">
                            Ideal for regular practitioners with unlimited
                            classes.
                          </p>
                        </div>
                      </div>
                      <div className="border-t border-grey py-10">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-white flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-black"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-white text-sm leading-150 font-light">
                              Unlimited classes every week
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-white flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-black"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-white text-sm leading-150 font-light">
                              Free trial workshop access
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-white flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-black"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-white text-sm leading-150 font-light">
                              Priority booking for members
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-black py-4 bg-white text-center rounded-full text-sm lg:text-base leading-150 font-semibold btn-interactive shimmer-btn">
                      CHOOSE YOUR PLAN
                    </div>
                  </RevealItem>
                  <RevealItem
                    variant="scale"
                    className="p-6 rounded-2xl card-lift"
                  >
                    <div className="space-y-10">
                      <div className="space-y-6">
                        <div className="text-black text-lg leading-140 font-semibold">
                          Premium Plan
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-end gap-1">
                            <div className="text-black text-[32px] leading-140">
                              $129
                            </div>
                            <div className="text-grey text-sm leading-150 font-light mb-1">
                              /month
                            </div>
                          </div>
                          <p className="text-grey text-sm leading-150 font-light">
                            Best for members seeking full access and perks.
                          </p>
                        </div>
                      </div>
                      <div className="border-t border-grey py-10">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-black flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-black text-sm leading-150 font-light">
                              Access all pilates sessions.
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-black flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-black text-sm leading-150 font-light">
                              One private class monthly.
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4.5 h-4.5 rounded-full bg-black flex items-center justify-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div className="text-black text-sm leading-150 font-light">
                              Access to private events.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-black py-4 border border-black text-center rounded-full text-sm lg:text-base leading-150 font-semibold btn-interactive shimmer-btn">
                      CHOOSE YOUR PLAN
                    </div>
                  </RevealItem>
                </RevealStagger>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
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
