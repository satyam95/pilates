"use client";

import { AnimatePresence, Reveal, SlideIn, TextReveal } from "@/app/motion";
import { classSlides } from "@/data";
import Image from "next/image";
import { useState } from "react";

const ClassSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const visibleCount = 3;

  const classNextSlide = () => {
    if (currentSlide < classSlides.length - visibleCount) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const classPrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const visibleClasses = classSlides.slice(
    currentSlide,
    currentSlide + visibleCount,
  );
  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-10 md:space-y-20">
          <Reveal className="flex flex-col md:flex-row gap-2 md:gap-0 md:items-end justify-between">
            <div className="space-y-2 md:space-y-4">
              <div className="text-xs md:text-base leading-150 text-black font-semibold">
                — CLASSES —
              </div>
              <TextReveal
                as="h3"
                text="Find Your Perfect Class"
                className="text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]"
              />
            </div>
            <p className="md:mb-2 max-w-100 font-light text-grey text-xs md:text-base leading-150">
              From beginner-friendly sessions to advanced pilates, find the
              class that suits you best.
            </p>
          </Reveal>
          <Reveal className="space-y-12" delay={0.08}>
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 xl:gap-4">
                {visibleClasses.map((item, index) => (
                  <SlideIn
                    key={`${item.title}-${currentSlide}`}
                    index={index}
                    direction="up"
                    className="group p-4 rounded-2xl transition-colors duration-300 hover:bg-black cursor-pointer card-lift"
                  >
                    <div className="space-y-2">
                      <div className="w-full h-60 md:h-75 bg-gray-200 rounded-lg relative overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          priority
                          className="object-cover image-zoom"
                        />
                      </div>
                      <div className="space-y-3 md:space-y-4">
                        <div className="flex flex-row md:flex-col lg:flex-row items-center md:items-start lg:items-center justify-between space-y-1 lg:space-y-0">
                          <div className="text-sm leading-150 text-black group-hover:text-white font-light flex items-center gap-1 md:gap-2">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-black transition-colors duration-300 group-hover:text-white w-4 h-4 md:w-5 md:h-5"
                            >
                              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                              <rect x="15" y="5" width="4" height="12" rx="1" />
                              <rect x="7" y="8" width="4" height="9" rx="1" />
                            </svg>
                            {item.level}
                          </div>
                          <div className="text-sm leading-150 text-black group-hover:text-white font-light flex items-center gap-1 md:gap-2">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-black transition-colors duration-300 group-hover:text-white w-4 h-4 md:w-5 md:h-5"
                            >
                              <circle cx="12" cy="13" r="8" />
                              <path d="M12 9v4l2 2" />
                              <path d="M5 3 2 6" />
                              <path d="m22 6-3-3" />
                              <path d="M6.38 18.7 4 21" />
                              <path d="M17.64 18.67 20 21" />
                            </svg>
                            {item.duration}
                          </div>
                          <div className="text-sm leading-150 text-black group-hover:text-white font-light flex items-center gap-1 md:gap-2">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-black transition-colors duration-300 group-hover:text-white w-4 h-4 md:w-5 md:h-5"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <circle cx="12" cy="12" r="6" />
                              <circle cx="12" cy="12" r="2" />
                            </svg>
                            {item.focus}
                          </div>
                        </div>
                        <div className="space-y-1 md:space-y-2">
                          <h4 className="text-black group-hover:text-white text-lg md:text-2xl leading-140 font-semibold transition-colors duration-300">
                            {item.title}
                          </h4>
                          <p className="text-grey group-hover:text-primary text-sm md:text-base leading-150 font-light transition-colors duration-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </SlideIn>
                ))}
              </div>
            </AnimatePresence>
            <div className="flex items-center justify-between gap-6">
              <div className="flex-1 h-[2px] bg-primary rounded-full overflow-hidden">
                <div
                  className="h-full bg-black transition-all duration-500"
                  style={{
                    width: `${
                      ((currentSlide + visibleCount) / classSlides.length) * 100
                    }%`,
                  }}
                />
              </div>
              <div className="flex items-center justify-center gap-3">
                <div
                  onClick={classPrevSlide}
                  className="w-10 h-10 rounded-full border border-black flex items-center justify-center icon-btn"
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
                  onClick={classNextSlide}
                  className="w-10 h-10 rounded-full bg-black flex items-center justify-center icon-btn"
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
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ClassSection;
