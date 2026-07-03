"use client";

import {
  AnimatePresence,
  Float,
  Reveal,
  TextReveal,
  motion,
} from "@/app/motion";
import { testimonials } from "@/data";
import Image from "next/image";
import { useState } from "react";

const InstructorSection = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const cards = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];
  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-16 md:space-y-20">
          <Reveal className="space-y-2">
            <div className="space-y-2 md:space-y-4">
              <div className="text-center text-xs md:text-base leading-150 text-black font-semibold">
                — INSTRUCTORS —
              </div>
              <TextReveal
                as="h3"
                text="Guided by Passion and Purpose"
                className="text-center text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]"
              />
            </div>
            <p className="text-center font-light text-grey text-xs md:text-base leading-150">
              Passionate teachers guiding your journey with care.
            </p>
          </Reveal>
          <Reveal className="relative" delay={0.08}>
            <div className="max-w-114 mx-auto">
              <div className="sapce-y-0 md:space-y-12">
                <div className="relative h-[400px] w-[280px] md:w-[356px] mx-auto">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute inset-0"
                    >
                      {cards
                        .slice()
                        .reverse()
                        .map((card, index) => {
                          const styles = [
                            {
                              rotate: "-16deg",
                              z: "z-0",
                            },
                            {
                              rotate: "-8deg",
                              z: "z-10",
                            },
                            {
                              rotate: "0deg",
                              z: "z-20",
                            },
                          ];

                          const style = styles[index];

                          return (
                            <div
                              key={card.image}
                              className={`absolute inset-0 ${style.z} p-6 rounded-2xl h-80 w-70 md:h-100 md:w-89 overflow-hidden transition-all duration-500`}
                              style={{
                                transform: `rotate(${style.rotate})`,
                              }}
                            >
                              <Image
                                src={card.image}
                                alt={card.name}
                                fill
                                className="object-cover"
                              />

                              <div className="relative z-10 flex flex-col justify-between h-full">
                                <div className="flex justify-end">
                                  <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center">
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
                                      <path d="M5 12h14" />
                                      <path d="M12 5v14" />
                                    </svg>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="text-white text-2xl font-semibold">
                                    {card.name}
                                  </h4>
                                  <p className="text-white">{card.role}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <div
                    onClick={prevSlide}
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
                    onClick={nextSlide}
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
            </div>
            <div className="hidden lg:flex absolute w-full left-0 top-25 items-center justify-between pointer-events-none select-none">
              <Float
                duration={6}
                distance={12}
                className="text-primary font-medium text-[160px] leading-120"
              >
                ELITE
              </Float>
              <Float
                duration={7}
                distance={14}
                className="text-primary font-medium text-[160px] leading-120"
              >
                TEAM
              </Float>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default InstructorSection;
