"use client";

import {
  AnimatePresence,
  CountUp,
  Reveal,
  RevealItem,
  RevealStagger,
} from "@/app/motion";
import { testimonialSlides } from "@/data";
import Image from "next/image";
import { useState } from "react";

const TestimonialSection = () => {
  const [testimonialSlideIndex, setTestimonialSlideIndex] = useState(0);

  const visibleTestimonialCount = 3;

  const handleNextTestimonials = () => {
    if (
      testimonialSlideIndex <
      testimonialSlides.length - visibleTestimonialCount
    ) {
      setTestimonialSlideIndex((prev) => prev + visibleTestimonialCount);
    }
  };

  const handlePrevTestimonials = () => {
    if (testimonialSlideIndex > 0) {
      setTestimonialSlideIndex((prev) => prev - visibleTestimonialCount);
    }
  };

  const visibleTestimonials = testimonialSlides.slice(
    testimonialSlideIndex,
    testimonialSlideIndex + visibleTestimonialCount,
  );
  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-10 md:space-y-20">
          <Reveal className="space-y-2 md:space-y-4">
            <div className="text-xs md:text-base leading-150 text-black font-semibold">
              — TESTIMONIALS —
            </div>
            <h3 className="text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]">
              Voices of Our Pilates Community
            </h3>
          </Reveal>
          <Reveal
            className="flex w-full items-stretch items-start gap-10 lg:gap-45"
            delay={0.08}
          >
            <div className="w-66 hidden md:flex flex-col justify-end">
              <div className="space-y-4">
                <h2 className="text-[64px] leading-120 tracking-[-2%]">
                  <CountUp to={120} suffix="+" />
                </h2>
                <div className="inline-flex px-5 py-2 bg-primary rounded-full text-black text-base leading-150 font-light">
                  Empowered pilates members
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="space-y-10">
                <AnimatePresence mode="wait">
                  <RevealStagger
                    fast
                    key={testimonialSlideIndex}
                    className="space-y-6 md:space-y-10"
                  >
                    {visibleTestimonials.map((item, index) => (
                      <RevealItem
                        key={index}
                        variant="left"
                        className="flex items-start gap-4 md:gap-10"
                      >
                        <div className="w-30 h-30 md:w-40 md:h-40 rounded-lg overflow-hidden relative">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover image-zoom"
                          />
                        </div>

                        <div className="flex-1 border-t border-grey pt-4 md:pt-6">
                          <div className="space-y-3 md:space-y-6">
                            <div className="flex gap-2">
                              {Array.from({ length: 5 }).map((_, starIndex) => (
                                <Image
                                  key={starIndex}
                                  src="/star.png"
                                  alt="star"
                                  width={21}
                                  height={21}
                                  className="w-4 h-4 md:w-[21px] md:h-[21px]"
                                />
                              ))}
                            </div>

                            <div className="space-y-1 md:space-y-4">
                              <h5 className="text-sm md:text-lg font-semibold">
                                {item.name}
                              </h5>

                              <p className="text-grey text-xs md:text-base">{item.review}</p>
                            </div>
                          </div>
                        </div>
                      </RevealItem>
                    ))}
                  </RevealStagger>
                </AnimatePresence>
                <div className="flex items-center justify-between gap-6">
                  <div className="flex-1 h-[2px] bg-primary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-black transition-all duration-500"
                      style={{
                        width: `${
                          ((testimonialSlideIndex + visibleTestimonialCount) /
                            testimonialSlides.length) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <div
                      onClick={handlePrevTestimonials}
                      className={`w-10 h-10 rounded-full border border-black flex items-center justify-center transition-opacity icon-btn ${
                        testimonialSlideIndex === 0
                          ? "opacity-40 pointer-events-none"
                          : "cursor-pointer"
                      }`}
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
                        className="text-black"
                      >
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </div>
                    <div
                      onClick={handleNextTestimonials}
                      className={`w-10 h-10 rounded-full bg-black flex items-center justify-center transition-opacity icon-btn ${
                        testimonialSlideIndex >=
                        testimonialSlides.length - visibleTestimonialCount
                          ? "opacity-40 pointer-events-none"
                          : "cursor-pointer"
                      }`}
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
                        className="text-white"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
