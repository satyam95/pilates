"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const testimonials = [
  {
    image: "/images/testimonial_1.jpg",
    name: "Graham Brooks",
    role: "Athletic Conditioning Expert",
  },
  {
    image: "/images/testimonial_2.jpg",
    name: "Emma Wilson",
    role: "Fitness Coach",
  },
  {
    image: "/images/testimonial_3.jpg",
    name: "John Carter",
    role: "Nutrition Specialist",
  },
];

const classSlides = [
  {
    title: "Mat Pilates",
    image: "/images/class_1.jpg",
    level: "Beginner",
    duration: "45 min",
    focus: "Core Strength & Breathing",
    description:
      "Gentle mat exercises focused on core activation and controlled breathing.",
  },
  {
    title: "Reformer Pilates",
    image: "/images/class_2.jpg",
    level: "Intermediate",
    duration: "60 min",
    focus: "Strength & Posture",
    description:
      "Equipment-based training designed to tone muscles and improve posture.",
  },
  {
    title: "Pilates for Athletes",
    image: "/images/class_3.jpg",
    level: "Advanced",
    duration: "60 min",
    focus: "Peak Performance",
    description:
      "Performance-driven sessions targeting strength, balance, and endurance.",
  },
  {
    title: "Prenatal Pilates",
    image: "/images/class_1.jpg",
    level: "Beginner",
    duration: "45 min",
    focus: "Mobility",
    description: "Safe and effective exercises for expecting mothers.",
  },
  {
    title: "Power Pilates",
    image: "/images/class_2.jpg",
    level: "Advanced",
    duration: "60 min",
    focus: "Full Body",
    description: "High-intensity Pilates for strength and endurance.",
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState(0);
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

  const visibleClasses = classSlides.slice(
    currentSlide,
    currentSlide + visibleCount,
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-1/2 -translate-x-1/2 w-full z-50 transition-all duration-500 ease-out ${
          scrolled ? "top-3" : "top-0"
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-full transition-all duration-500 ease-out ${
            scrolled
              ? "container mx-auto bg-white/90 backdrop-blur-lg shadow-xl px-6 py-3"
              : "container mx-auto px-0 py-4 bg-transparent"
          }`}
        >
          <Image src="/logo.png" alt="logo" width={168} height={32} />
          <nav>
            <ul className="flex items-center gap-4">
              <li className="text-base leading-150 font-semibold uppercase bg-white px-6 py-2 rounded-full cursor-pointer">
                Home
              </li>
              <li className="text-base leading-150 font-semibold uppercase px-6 py-2 rounded-full cursor-pointer">
                About
              </li>
              <li className="text-base leading-150 font-semibold uppercase px-6 py-2 rounded-full cursor-pointer">
                Classes
              </li>
              <li className="text-base leading-150 font-semibold uppercase px-6 py-2 rounded-full cursor-pointer">
                Contact
              </li>
            </ul>
          </nav>
          <div className="border border-black rounded-full py-2 px-4 text-black text-base leading-150 font-semibold flex items-center gap-2">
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
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
              <path d="M8 14h.01" />
              <path d="M12 14h.01" />
              <path d="M16 14h.01" />
              <path d="M8 18h.01" />
              <path d="M12 18h.01" />
              <path d="M16 18h.01" />
            </svg>
            SCHEDULE
          </div>
        </div>
      </header>
      <main>
        <section className="relative pt-[calc(4rem+5rem)] pb-50 overflow-hidden">
          <Image
            src="/images/hero.jpg"
            alt="hero image"
            fill
            priority
            className="object-cover -z-20"
          />
          <div className="absolute inset-0 bg-black/20 -z-10" />
          <div className="container relative z-10 mx-auto">
            <div className="space-y-12">
              <div className="space-y-12">
                <div className="space-y-4">
                  <h2 className="text-center text-[64px] leading-120 tracking-[-2%] italic">
                    Stronger Core, Stronger You
                  </h2>
                  <p className="text-center font-light text-base leading-150 text-black max-w-155 mx-auto">
                    Strengthen your body, calm your mind, and embrace mindful
                    movement with our expert-led pilates sessions.
                  </p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-black px-8 py-4 rounded-full text-white text-base leading-150 font-semibold">
                    BOOK YOUR SESSION
                  </div>
                </div>
              </div>
              <p className="font-light text-base leading-150 text-black">
                We don’t move to tire the body unnecessarily
              </p>
              <div className="flex items-end justify-between">
                <div className="space-y-6">
                  <div className="flex items-center justify-between w-86 border-b border-black pb-4">
                    <div className="font-light text-base leading-150 text-black">
                      01
                    </div>
                    <div className="font-light text-base leading-150 text-black">
                      Move gracefully in harmony.
                    </div>
                    <Image
                      src="/flower.png"
                      alt="flower icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <div className="flex items-center justify-between w-86 border-b border-black pb-4">
                    <div className="font-light text-base leading-150 text-black">
                      02
                    </div>
                    <div className="font-light text-base leading-150 text-black">
                      Breathe deeply in stillness.
                    </div>
                    <Image
                      src="/heart.png"
                      alt="flower icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <div className="flex items-center justify-between w-86 border-b border-black pb-4">
                    <div className="font-light text-base leading-150 text-black">
                      03
                    </div>
                    <div className="font-light text-base leading-150 text-black">
                      Embrace mindful resilience.
                    </div>
                    <Image
                      src="/lotus.png"
                      alt="flower icon"
                      width={24}
                      height={24}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="inline-flex">
                    <div className="relative overflow-hidden w-10 h-10 rounded-full bg-gray-200">
                      <Image
                        src="/images/avatar_1.jpg"
                        alt="avatar_1"
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <div className="relative overflow-hidden -ml-2.5 w-10 h-10 rounded-full bg-gray-200">
                      <Image
                        src="/images/avatar_2.jpg"
                        alt="avatar_2"
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <div className="relative overflow-hidden -ml-2.5 w-10 h-10 rounded-full bg-gray-200">
                      <Image
                        src="/images/avatar_3.jpg"
                        alt="avatar_3"
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex items-end gap-2">
                    <div className="text-[32px] leading-140 text-black">
                      50+
                    </div>
                    <div className="font-light text-base leading-150 text-black">
                      Successful Body Transformations
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="pt-30 pb-15">
          <div className="container mx-auto">
            <div className="space-y-20">
              <div className="space-y-10">
                <div className="text-center text-base leading-150 text-black font-semibold">
                  — IMPACT —
                </div>
                <h4 className="text-center max-w-[1034px] mx-auto text-[32px] leading-[140%] text-black">
                  A growing community dedicated{" "}
                  <span className="inline-flex align-middle py-1 px-3.5 bg-primary rounded-full mx-1">
                    <Image
                      src="/lotus.png"
                      alt="lotus icon"
                      width={24}
                      height={24}
                    />
                  </span>{" "}
                  to health and wellness, empowering each other to build{" "}
                  <span className="text-grey">
                    strength, find balance, and embrace mindful{" "}
                    <span className="inline-flex w-15 h-8 align-middle py-1 px-3.5 bg-primary rounded-full mx-1">
                      {/* <Image
                    src="/lotus.png"
                    alt="lotus icon"
                    width={24}
                    height={24}
                  /> */}
                    </span>{" "}
                    — creating a space where movement inspires harmony.
                  </span>
                </h4>
              </div>
              <div className="max-w-[1000px] mx-auto grid grid-cols-4 gap-25">
                <div className="space-y-2">
                  <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                    10
                  </h3>
                  <p className="text-center font-light text-grey text-base leading-150">
                    Certified pilates instructors team
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                    8+
                  </h3>
                  <p className="text-center font-light text-grey text-base leading-150">
                    Years of experience in pilates practice
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                    35
                  </h3>
                  <p className="text-center font-light text-grey text-base leading-150">
                    Empowering weekly pilates practice
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                    120+
                  </h3>
                  <p className="text-center font-light text-grey text-base leading-150">
                    Empowered pilates members community
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="space-y-20">
              <div className="flex items-end justify-between">
                <div className="space-y-4">
                  <div className="text-base leading-150 text-black font-semibold">
                    — VALUE —
                  </div>
                  <h3 className="text-[54px] leading-130 text-black tracking-[-2%]">
                    Why Choose Alluna Pilates
                  </h3>
                </div>
                <p className="mb-2 max-w-100 font-light text-grey text-base leading-150">
                  Discover the transformative benefits of pilates for body,
                  mind, and lifestyle.
                </p>
              </div>
              <div className="flex gap-10">
                <div className="w-[520px]">
                  <div className="relative overflow-hidden h-full w-full bg-gray-50 rounded-xl">
                    <Image
                      src="/images/value.jpg"
                      alt="value_hero"
                      fill
                      priority
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="grid grid-cols-2 gap-x-10">
                    <div className="py-10 border-t border-b border-black">
                      <div className="space-y-10">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                          <Image
                            src="/dumbbell.png"
                            alt="dumbbell icon"
                            height={24}
                            width={24}
                          />
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-black text-2xl leading-140 font-semibold">
                            Improved Core Strength
                          </h4>
                          <p className="text-grey text-base leading-150 font-light">
                            Develop strength and balance through precise,
                            core-centered movements.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="py-10 border-t border-b border-black">
                      <div className="space-y-10">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                          <Image
                            src="/command.png"
                            alt="dumbbell icon"
                            height={24}
                            width={24}
                          />
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-black text-2xl leading-140 font-semibold">
                            Increased Flexibility
                          </h4>
                          <p className="text-grey text-base leading-150 font-light">
                            Expand your mobility with smooth and intentional
                            motion towards inner harmony.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="py-10 border-b border-black">
                      <div className="space-y-10">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                          <Image
                            src="/bandage.png"
                            alt="dumbbell icon"
                            height={24}
                            width={24}
                          />
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-black text-2xl leading-140 font-semibold">
                            Better Posture
                          </h4>
                          <p className="text-grey text-base leading-150 font-light">
                            Align your spine and develop awareness for daily
                            posture improvements.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="py-10 border-b border-black">
                      <div className="space-y-10">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                          <Image
                            src="/heart.png"
                            alt="dumbbell icon"
                            height={24}
                            width={24}
                          />
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-black text-2xl leading-140 font-semibold">
                            Low-Impact Fitness
                          </h4>
                          <p className="text-grey text-base leading-150 font-light">
                            Safe and effective Pilates workouts suitable for all
                            ages and levels.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="space-y-20">
              <div className="space-y-2">
                <div className="space-y-4">
                  <div className="text-center text-base leading-150 text-black font-semibold">
                    — INSTRUCTORS —
                  </div>
                  <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                    Guided by Passion and Purpose
                  </h3>
                </div>
                <p className="text-center font-light text-grey text-base leading-150">
                  Passionate teachers guiding your journey with care.
                </p>
              </div>
              <div className="relative">
                <div className="max-w-114 mx-auto">
                  <div className="space-y-12">
                    <div className="relative h-[400px] w-[356px] mx-auto">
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
                              className={`absolute inset-0 ${style.z} p-6 rounded-2xl h-100 w-89 overflow-hidden transition-all duration-500`}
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
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <div
                        onClick={prevSlide}
                        className="w-10 h-10 rounded-full border border-black flex items-center justify-center"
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
                        className="w-10 h-10 rounded-full bg-black flex items-center justify-center"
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
                <div className="absolute w-full left-0 top-25 flex items-center justify-between">
                  <div className="text-primary font-medium text-[160px] leading-120">
                    ELITE
                  </div>
                  <div className="text-primary font-medium text-[160px] leading-120">
                    TEAM
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="aspect-video bg-gray-200 w-full rounded-2xl p-10 relative overflow-hidden">
              <Image
                src="/images/video-bg.jpg"
                alt="value_hero"
                fill
                priority
                className="object-cover"
              />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="space-y-20">
                  <h3 className="max-w-162 text-[54px] leading-130 text-white tracking-[-2%]">
                    Move with Strength and Graceful Serenity
                  </h3>
                  <div className="text-base leading-150 text-white font-semibold">
                    — MINDFUL MOVEMENT JOURNEY —
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="max-w-96 text-base leading-150 text-white font-light">
                    Flow through each exercise to build core strength,
                    flexibility, and find inner balance.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="bg-white px-6 py-4 rounded-full text-black text-base leading-150 font-semibold flex items-center justify-center gap-4">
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
                        <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                      </svg>
                      WATCH VIDEO
                    </div>
                    <div className="h-14 w-14 rounded-full border border-white flex items-center justify-center">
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
                        <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                        <path d="M16 9a5 5 0 0 1 0 6" />
                        <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="space-y-20">
              <div className="flex items-end justify-between">
                <div className="space-y-4">
                  <div className="text-base leading-150 text-black font-semibold">
                    — CLASSES —
                  </div>
                  <h3 className="text-[54px] leading-130 text-black tracking-[-2%]">
                    Find Your Perfect Class
                  </h3>
                </div>
                <p className="mb-2 max-w-100 font-light text-grey text-base leading-150">
                  From beginner-friendly sessions to advanced pilates, find the
                  class that suits you best.
                </p>
              </div>
              <div className="space-y-12">
                <div className="grid grid-cols-3 gap-4">
                  {/* <div className="p-4 rounded-2xl">
                    <div className="space-y-2">
                      <div className="w-full h-75 bg-gray-200 rounded-lg relative overflow-hidden">
                        <Image
                          src="/images/class_1.jpg"
                          alt="value_hero"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm leading-150 text-black font-light flex items-center gap-2">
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
                              className="text-black"
                            >
                              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                              <rect x="15" y="5" width="4" height="12" rx="1" />
                              <rect x="7" y="8" width="4" height="9" rx="1" />
                            </svg>
                            Beginner
                          </div>
                          <div className="text-sm leading-150 text-black font-light flex items-center gap-2">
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
                              className="text-black"
                            >
                              <circle cx="12" cy="13" r="8" />
                              <path d="M12 9v4l2 2" />
                              <path d="M5 3 2 6" />
                              <path d="m22 6-3-3" />
                              <path d="M6.38 18.7 4 21" />
                              <path d="M17.64 18.67 20 21" />
                            </svg>
                            45 min
                          </div>
                          <div className="text-sm leading-150 text-black font-light flex items-center gap-2">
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
                              className="text-black"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <circle cx="12" cy="12" r="6" />
                              <circle cx="12" cy="12" r="2" />
                            </svg>
                            Core Strength & Breathing
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-black text-2xl leading-140 font-semibold">
                            Mat Pilates
                          </h4>
                          <p className="text-grey text-base leading-150 font-light">
                            Gentle mat exercises focused on core activation and
                            controlled breathing.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-black rounded-2xl">
                    <div className="space-y-2">
                      <div className="w-full h-75 bg-gray-100 rounded-lg relative overflow-hidden">
                        <Image
                          src="/images/class_2.jpg"
                          alt="value_hero"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm leading-150 text-white font-light flex items-center gap-2">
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
                              className="text-white"
                            >
                              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                              <rect x="15" y="5" width="4" height="12" rx="1" />
                              <rect x="7" y="8" width="4" height="9" rx="1" />
                            </svg>
                            Intermediate
                          </div>
                          <div className="text-sm leading-150 text-white font-light flex items-center gap-2">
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
                              className="text-white"
                            >
                              <circle cx="12" cy="13" r="8" />
                              <path d="M12 9v4l2 2" />
                              <path d="M5 3 2 6" />
                              <path d="m22 6-3-3" />
                              <path d="M6.38 18.7 4 21" />
                              <path d="M17.64 18.67 20 21" />
                            </svg>
                            60 min
                          </div>
                          <div className="text-sm leading-150 text-white font-light flex items-center gap-2">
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
                              className="text-white"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <circle cx="12" cy="12" r="6" />
                              <circle cx="12" cy="12" r="2" />
                            </svg>
                            Strength & Posture
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-white text-2xl leading-140 font-semibold">
                            Reformer Pilates
                          </h4>
                          <p className="text-primary text-base leading-150 font-light">
                            Equipment-based training designed to tone muscles
                            and improve posture.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl">
                    <div className="space-y-2">
                      <div className="w-full h-75 bg-gray-200 rounded-lg relative overflow-hidden">
                        <Image
                          src="/images/class_3.jpg"
                          alt="value_hero"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm leading-150 text-black font-light flex items-center gap-2">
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
                              className="text-black"
                            >
                              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                              <rect x="15" y="5" width="4" height="12" rx="1" />
                              <rect x="7" y="8" width="4" height="9" rx="1" />
                            </svg>
                            Advanced
                          </div>
                          <div className="text-sm leading-150 text-black font-light flex items-center gap-2">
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
                              className="text-black"
                            >
                              <circle cx="12" cy="13" r="8" />
                              <path d="M12 9v4l2 2" />
                              <path d="M5 3 2 6" />
                              <path d="m22 6-3-3" />
                              <path d="M6.38 18.7 4 21" />
                              <path d="M17.64 18.67 20 21" />
                            </svg>
                            60 min
                          </div>
                          <div className="text-sm leading-150 text-black font-light flex items-center gap-2">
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
                              className="text-black"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <circle cx="12" cy="12" r="6" />
                              <circle cx="12" cy="12" r="2" />
                            </svg>
                            Peak Performance
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-black text-2xl leading-140 font-semibold">
                            Pilates for Athletes
                          </h4>
                          <p className="text-grey text-base leading-150 font-light">
                            Performance-driven sessions targeting strength,
                            balance, and endurance.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div> */}
                  {visibleClasses.map((item) => (
                    <div
                      key={item.title}
                      className="group p-4 rounded-2xl transition-colors duration-300 hover:bg-black"
                    >
                      <div className="space-y-2">
                        <div className="w-full h-75 bg-gray-200 rounded-lg relative overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            priority
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="text-sm leading-150 text-black group-hover:text-white font-light flex items-center gap-2">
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
                                className="text-black transition-colors duration-300 group-hover:text-white"
                              >
                                <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                                <rect
                                  x="15"
                                  y="5"
                                  width="4"
                                  height="12"
                                  rx="1"
                                />
                                <rect x="7" y="8" width="4" height="9" rx="1" />
                              </svg>
                              {item.level}
                            </div>
                            <div className="text-sm leading-150 text-black group-hover:text-white font-light flex items-center gap-2">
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
                                className="text-black transition-colors duration-300 group-hover:text-white"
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
                            <div className="text-sm leading-150 text-black group-hover:text-white font-light flex items-center gap-2">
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
                                className="text-black transition-colors duration-300 group-hover:text-white"
                              >
                                <circle cx="12" cy="12" r="10" />
                                <circle cx="12" cy="12" r="6" />
                                <circle cx="12" cy="12" r="2" />
                              </svg>
                              {item.focus}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h4 className="text-black group-hover:text-white text-2xl leading-140 font-semibold transition-colors duration-300">
                              {item.title}
                            </h4>
                            <p className="text-grey group-hover:text-primary text-base leading-150 font-light transition-colors duration-300">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-6">
                  <div className="flex-1 h-[2px] bg-primary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-black transition-all duration-500"
                      style={{
                        width: `${
                          ((currentSlide + visibleCount) / classSlides.length) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <div
                      onClick={classPrevSlide}
                      className="w-10 h-10 rounded-full border border-black flex items-center justify-center"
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
                      className="w-10 h-10 rounded-full bg-black flex items-center justify-center"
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
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="bg-primary py-10 px-12 rounded-2xl">
              <div className="space-y-12">
                <div className="space-y-4">
                  <div className="text-center text-base leading-150 text-black font-semibold">
                    — SCHEDULE —
                  </div>
                  <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                    Find Your Perfect Schedule
                  </h3>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="text-white text-base font-semibold leading-150 px-6 py-2 rounded-full bg-black">
                    ALL
                  </div>
                  <div className="text-black text-base font-light leading-150 px-6 py-2 rounded-full">
                    MONDAY
                  </div>
                  <div className="text-black text-base font-light leading-150 px-6 py-2 rounded-full">
                    TUESDAY
                  </div>
                  <div className="text-black text-base font-light leading-150 px-6 py-2 rounded-full">
                    WEDNESDAY
                  </div>
                  <div className="text-black text-base font-light leading-150 px-6 py-2 rounded-full">
                    THURSDAY
                  </div>
                  <div className="text-black text-base font-light leading-150 px-6 py-2 rounded-full">
                    FRIDAY
                  </div>
                  <div className="text-black text-base font-light leading-150 px-6 py-2 rounded-full">
                    SATURDAY
                  </div>
                  <div className="text-black text-base font-light leading-150 px-6 py-2 rounded-full">
                    SUNDAY
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="text-black text-center text-base font-semibold leading-150 py-2 rounded-t-lg bg-white/70">
                      MONDAY
                    </div>
                    <div className="space-y-0">
                      <div className="flex items-center justify-between px-2 py-4">
                        <div className="w-[8%] text-black text-base font-light leading-150">
                          01
                        </div>
                        <div className="w-[22%] text-black text-base font-semibold leading-150">
                          06:00 AM - 06:50 AM
                        </div>
                        <div className="w-[16%] text-black text-base font-light leading-150">
                          50 Minutes
                        </div>
                        <div className="w-[18%] text-black text-base font-light leading-150">
                          Carl White
                        </div>
                        <div className="w-[20%] text-black text-base font-semibold leading-150">
                          Mat Pilates
                        </div>
                        <div className="w-[12%] text-black text-base font-light leading-150">
                          Studio B
                        </div>
                        <div className="w-[4%] flex justify-end">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white"
                            >
                              <path d="M7 7h10v10" />
                              <path d="M7 17 17 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between px-2 py-4">
                        <div className="w-[8%] text-black text-base font-light leading-150">
                          02
                        </div>
                        <div className="w-[22%] text-black text-base font-semibold leading-150">
                          08:00 AM - 08:45 AM
                        </div>
                        <div className="w-[16%] text-black text-base font-light leading-150">
                          45 Minutes
                        </div>
                        <div className="w-[18%] text-black text-base font-light leading-150">
                          Andrea Hartman
                        </div>
                        <div className="w-[20%] text-black text-base font-semibold leading-150">
                          Evening Relaxation Pilates
                        </div>
                        <div className="w-[12%] text-black text-base font-light leading-150">
                          Studio A
                        </div>
                        <div className="w-[4%] flex justify-end">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white"
                            >
                              <path d="M7 7h10v10" />
                              <path d="M7 17 17 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-black text-center text-base font-semibold leading-150 py-2 rounded-t-lg bg-white/70">
                      TUESDAY
                    </div>
                    <div className="space-y-0">
                      <div className="flex items-center justify-between px-2 py-4">
                        <div className="w-[8%] text-black text-base font-light leading-150">
                          01
                        </div>
                        <div className="w-[22%] text-black text-base font-semibold leading-150">
                          05:30 AM - 06:15 AM
                        </div>
                        <div className="w-[16%] text-black text-base font-light leading-150">
                          45 Minutes
                        </div>
                        <div className="w-[18%] text-black text-base font-light leading-150">
                          Lena Chen
                        </div>
                        <div className="w-[20%] text-black text-base font-semibold leading-150">
                          Prenatal Pilates
                        </div>
                        <div className="w-[12%] text-black text-base font-light leading-150">
                          Studio A
                        </div>
                        <div className="w-[4%] flex justify-end">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white"
                            >
                              <path d="M7 7h10v10" />
                              <path d="M7 17 17 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between px-2 py-4">
                        <div className="w-[8%] text-black text-base font-light leading-150">
                          02
                        </div>
                        <div className="w-[22%] text-black text-base font-semibold leading-150">
                          07:30 AM - 08:30 AM
                        </div>
                        <div className="w-[16%] text-black text-base font-light leading-150">
                          60 Minutes
                        </div>
                        <div className="w-[18%] text-black text-base font-light leading-150">
                          Graham Brooks
                        </div>
                        <div className="w-[20%] text-black text-base font-semibold leading-150">
                          Reformer Pilates
                        </div>
                        <div className="w-[12%] text-black text-base font-light leading-150">
                          Studio C
                        </div>
                        <div className="w-[4%] flex justify-end">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white"
                            >
                              <path d="M7 7h10v10" />
                              <path d="M7 17 17 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-black text-center text-base font-semibold leading-150 py-2 rounded-t-lg bg-white/70">
                      WEDNESDAY
                    </div>
                    <div className="space-y-0">
                      <div className="flex items-center justify-between px-2 py-4">
                        <div className="w-[8%] text-black text-base font-light leading-150">
                          01
                        </div>
                        <div className="w-[22%] text-black text-base font-semibold leading-150">
                          07:00 AM - 07:50 AM
                        </div>
                        <div className="w-[16%] text-black text-base font-light leading-150">
                          50 Minutes
                        </div>
                        <div className="w-[18%] text-black text-base font-light leading-150">
                          Clara Jensen
                        </div>
                        <div className="w-[20%] text-black text-base font-semibold leading-150">
                          Gentle Flow Pilates
                        </div>
                        <div className="w-[12%] text-black text-base font-light leading-150">
                          Studio C
                        </div>
                        <div className="w-[4%] flex justify-end">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white"
                            >
                              <path d="M7 7h10v10" />
                              <path d="M7 17 17 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between px-2 py-4">
                        <div className="w-[8%] text-black text-base font-light leading-150">
                          02
                        </div>
                        <div className="w-[22%] text-black text-base font-semibold leading-150">
                          09:00 AM - 09:45 AM
                        </div>
                        <div className="w-[16%] text-black text-base font-light leading-150">
                          45 Minutes
                        </div>
                        <div className="w-[18%] text-black text-base font-light leading-150">
                          Daniel Reyes
                        </div>
                        <div className="w-[20%] text-black text-base font-semibold leading-150">
                          Power Pilates
                        </div>
                        <div className="w-[12%] text-black text-base font-light leading-150">
                          Studio A
                        </div>
                        <div className="w-[4%] flex justify-end">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white"
                            >
                              <path d="M7 7h10v10" />
                              <path d="M7 17 17 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <div className="flex-1 flex items-center">
                    <div className="h-[2px] w-full bg-black"></div>
                    <div className="h-[2px] w-full bg-white/70"></div>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center">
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
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="bg-gray-200 p-10 rounded-2xl relative overflow-hidden">
              <Image
                src="/images/form-bg.jpg"
                alt="value_hero"
                fill
                priority
                className="object-cover"
              />
              <div className="relative z-10 flex w-full items-stretch items-start gap-10">
                <div className="w-1/2 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="text-base leading-150 text-black font-semibold">
                      — JOIN THE ALLUNA COMMUNITY —
                    </div>
                    <h3 className="text-[54px] leading-130 text-black tracking-[-2%]">
                      Elevate Your Well-Being with Pilates
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center">
                        IG
                      </div>
                      <div className="text-base leading-150 text-white font-semibold">
                        @alluna_pilates
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                        </svg>
                      </div>
                      <div className="text-base leading-150 text-white font-semibold">
                        +1 (555) 010-0123
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                        </svg>
                      </div>
                      <div className="text-base leading-150 text-white font-semibold">
                        hello@pilatesalluna.co
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="bg-white p-10 rounded-2xl">
                    <div className="space-y-10">
                      <div className="space-y-4">
                        <h4 className="text-black text-2xl leading-140 font-semibold">
                          Step Into Balance and Grace
                        </h4>
                        <p className="text-grey text-base leading-150 font-light">
                          Every moment you spend moving with awareness is a step
                          toward balance and inner harmony.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-10">
                        <div className="border-b-[0.5px] border-grey">
                          <input
                            type="text"
                            placeholder="Name"
                            className="placeholder:text-grey placeholder:text-sm text-grey text-sm leading-150 font-light w-full outline-none py-4"
                          />
                        </div>
                        <div className="border-b-[0.5px] border-grey">
                          <input
                            type="text"
                            placeholder="Email"
                            className="placeholder:text-grey placeholder:text-sm text-grey text-sm leading-150 font-light w-full outline-none py-4"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1">
                        <div className="border-b-[0.5px] border-grey">
                          <input
                            type="text"
                            placeholder="Select Class"
                            className="placeholder:text-grey placeholder:text-sm text-grey text-sm leading-150 font-light w-full outline-none py-4"
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="text-black text-sm leading-150 font-light">
                          Preferred Schedule
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="pref_schedule"
                              value="Morning Session"
                            />
                            <div className="text-black text-sm leading-150 font-light">
                              Morning Session
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="pref_schedule"
                              value="Afternoon Session"
                            />
                            <div className="text-black text-sm leading-150 font-light">
                              Afternoon Session
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="pref_schedule"
                              value="Evening Session"
                            />
                            <div className="text-black text-sm leading-150 font-light">
                              Evening Session
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1">
                        <div className="border-b-[0.5px] border-grey">
                          <textarea
                            rows={2}
                            placeholder="Message"
                            className="placeholder:text-grey placeholder:text-sm text-grey text-sm leading-150 font-light w-full outline-none py-4"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-start">
                        <div className="bg-black px-8 py-4 rounded-full text-white text-base leading-150 font-semibold">
                          RESERVE YOUR SPOT
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="space-y-20">
              <div className="space-y-4">
                <div className="text-base leading-150 text-black font-semibold">
                  — TESTIMONIALS —
                </div>
                <h3 className="text-[54px] leading-130 text-black tracking-[-2%]">
                  Voices of Our Pilates Community
                </h3>
              </div>
              <div className="flex w-full items-stretch items-start gap-45">
                <div className="w-66 flex flex-col justify-end">
                  <div className="space-y-4">
                    <h2 className="text-[64px] leading-120 tracking-[-2%]">
                      120+
                    </h2>
                    <div className="inline-flex px-5 py-2 bg-primary rounded-full text-black text-base leading-150 font-light">
                      Empowered pilates members
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="space-y-10">
                    <div className="flex items-start gap-10">
                      <div className="w-40 h-40 bg-gray-200 rounded-lg relative overflow-hidden">
                        <Image
                          src="/images/client_1.jpg"
                          alt="value_hero"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 border-t border-grey pt-6">
                        <div className="space-y-6">
                          <div className="flex items-center gap-2">
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                          </div>
                          <div className="space-y-4">
                            <h5 className="text-black text-lg leading-140 font-semibold">
                              Amber Flinch
                            </h5>
                            <p className="text-grey text-base leading-150 font-light">
                              Alluna helped me regain strength after pregnancy.
                              I feel healthier every day. The instructors are
                              patient and truly understand each member’s needs.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-10">
                      <div className="w-40 h-40 bg-gray-200 rounded-lg relative overflow-hidden">
                        <Image
                          src="/images/client_2.jpg"
                          alt="value_hero"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 border-t border-grey pt-6">
                        <div className="space-y-6">
                          <div className="flex items-center gap-2">
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                          </div>
                          <div className="space-y-4">
                            <h5 className="text-black text-lg leading-140 font-semibold">
                              Betrand Lee
                            </h5>
                            <p className="text-grey text-base leading-150 font-light">
                              As an athlete, pilates improved my flexibility and
                              reduced injuries. I feel stronger, more balanced,
                              and ready to perform at my best.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-10">
                      <div className="w-40 h-40 bg-gray-200 rounded-lg relative overflow-hidden">
                        <Image
                          src="/images/client_3.jpg"
                          alt="value_hero"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 border-t border-grey pt-6">
                        <div className="space-y-6">
                          <div className="flex items-center gap-2">
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={21}
                              height={21}
                            />
                          </div>
                          <div className="space-y-4">
                            <h5 className="text-black text-lg leading-140 font-semibold">
                              Clara Simmons
                            </h5>
                            <p className="text-grey text-base leading-150 font-light">
                              I love the relaxing atmosphere and supportive
                              instructors at Alluna. Every class feels like a
                              personal retreat from my busy schedule. F{" "}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      <div className="flex-1 flex items-center">
                        <div className="h-[2px] w-full bg-black"></div>
                        <div className="h-[2px] w-full bg-primary"></div>
                      </div>
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center">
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
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-15">
          <div className="container mx-auto">
            <div className="space-y-20">
              <div className="space-y-4">
                <div className="text-center text-base leading-150 text-black font-semibold">
                  — MEMBERSHIP —
                </div>
                <div className="space-y-2">
                  <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                    Join the Movement, Feel the Change
                  </h3>
                  <p className="text-center font-light text-base leading-150 text-grey">
                    Flexible options to support your wellness journey.
                  </p>
                </div>
              </div>
              <div className="space-y-12">
                <div className="flex items-center justify-center gap-3">
                  <div className="font-semibold text-base leading-150 text-black">
                    Monthly
                  </div>
                  <div className="border border-black w-12 px-1 py-[3px] rounded-full">
                    <div className="h-2.5 w-5 bg-black rounded-full" />
                  </div>
                  <div className="font-light text-base leading-150 text-black">
                    Anually
                  </div>
                </div>
                <div className="bg-primary py-6 px-4 rounded-2xl">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="p-6 rounded-2xl">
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
                      <div className="text-black py-4 border border-black text-center rounded-full text-base leading-150 font-semibold">
                        CHOOSE YOUR PLAN
                      </div>
                    </div>
                    <div className="p-6 bg-black rounded-2xl">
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
                      <div className="text-black py-4 bg-white text-center rounded-full text-base leading-150 font-semibold">
                        CHOOSE YOUR PLAN
                      </div>
                    </div>
                    <div className="p-6 rounded-2xl">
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
                      <div className="text-black py-4 border border-black text-center rounded-full text-base leading-150 font-semibold">
                        CHOOSE YOUR PLAN
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="pt-15 pb-30">
          <div className="container mx-auto">
            <div className="space-y-20">
              <div className="space-y-4">
                <div className="text-center text-base leading-150 text-black font-semibold">
                  — FREQUENTLY ASKED QUESTIONS —
                </div>
                <h3 className="text-center text-[54px] leading-130 text-black tracking-[-2%]">
                  Quick Answers for Curious Minds
                </h3>
              </div>
              <div className="max-w-200 mx-auto space-y-12">
                <div className="space-y-0">
                  <div className="flex items-center justify-between gap-10 border-b border-grey/50 py-8">
                    <div className="w-5 text-lg leading-140 text-black font-semibold">
                      01
                    </div>
                    <div className="flex-1 text-lg leading-140 text-black font-semibold">
                      Do I need prior experience to join?
                    </div>
                    <div className="w-6">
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
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-10 border-b border-grey/50 py-8">
                    <div className="w-5 text-lg leading-140 text-black font-semibold">
                      02
                    </div>
                    <div className="flex-1 text-lg leading-140 text-black font-semibold">
                      What should I bring to class?
                    </div>
                    <div className="w-6">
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
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-10 border-b border-grey/50 py-8">
                    <div className="w-5 text-lg leading-140 text-black font-semibold">
                      03
                    </div>
                    <div className="flex-1 text-lg leading-140 text-black font-semibold">
                      Is online booking available?
                    </div>
                    <div className="w-6">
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
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-10 border-b border-grey/50 py-8">
                    <div className="w-5 text-lg leading-140 text-black font-semibold">
                      04
                    </div>
                    <div className="flex-1 text-lg leading-140 text-black font-semibold">
                      Can I switch membership plans?
                    </div>
                    <div className="w-6">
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
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-10 border-b border-grey/50 py-8">
                    <div className="w-5 text-lg leading-140 text-black font-semibold">
                      05
                    </div>
                    <div className="flex-1 text-lg leading-140 text-black font-semibold">
                      Are classes suitable during pregnancy?
                    </div>
                    <div className="w-6">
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
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="text-center text-center text-lg font-semibold leading-140">
                    Questions? We're Here to Help.
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="bg-black px-20 py-4 rounded-full text-white text-base leading-150 font-semibold">
                      LET US KNOW
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-black">
        <div className="container mx-auto">
          <div className="py-20">
            <div className="space-y-10">
              <h3 className="text-center text-[54px] leading-130 text-white tracking-[-2%]">
                Subscribe Our Newsletter
              </h3>
              <div className="max-w-100 border border-grey p-2 pl-6 rounded-full mx-auto flex items-center justify-between">
                <div className="flex-1 flex items-center gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-grey"
                  >
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                  <input
                    placeholder="Enter your email"
                    className="text-grey text-sm leading-150 outline-none flex-1 w-full"
                  />
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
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
                    className="text-black"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </div>
              </div>
              <div className="flex items-center justify-center gap-10">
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
                    Exclusive tips & workouts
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
                    Inspiration & ellness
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
                    Special offers & events
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="py-20 border-t border-grey">
            <div className="flex items-stretch items-start justify-between">
              <div className="w-100 flex flex-col justify-between">
                <div className="space-y-6">
                  <Image
                    src="/logo-white.png"
                    alt="logo"
                    width={215}
                    height={40}
                  />
                  <div className="text-white text-base leading-150 font-light">
                    Strengthen your body, calm your mind, and embrace mindful
                    movement with our expert-led pilates sessions.
                  </div>
                </div>
                <div className="text-white text-base leading-150 font-semibold">
                  © 2035 Alluna Pilates Studio. All Rights Reserved.
                </div>
              </div>
              <div className="w-170 space-y-12">
                <div className="flex items-center justify-between">
                  <div className="text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full">
                    HOME
                  </div>
                  <div className="text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full">
                    ABOUT
                  </div>
                  <div className="text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full">
                    SCHEDULE
                  </div>
                  <div className="text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full">
                    CLASSES
                  </div>
                  <div className="text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full">
                    CONTACT
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white text-base leading-150 font-light flex items-center gap-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +1 (212) 555-0198
                  </div>
                  <div className="text-white text-base leading-150 font-light flex items-center gap-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </svg>
                    hello@pilatesalluna.co
                  </div>
                  <div className="text-white text-base leading-150 font-light flex items-center gap-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="13" r="8" />
                      <path d="M12 9v4l2 2" />
                      <path d="M5 3 2 6" />
                      <path d="m22 6-3-3" />
                      <path d="M6.38 18.7 4 21" />
                      <path d="M17.64 18.67 20 21" />
                    </svg>
                    08.00AM - 10.00PM
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="max-w-108 flex item-start gap-4 text-white text-base leading-150 font-light">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Alluna Pilates Studio, 123 Elm Street, Suite 400, New York,
                    NY 10001, USA
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center">
                      IG
                    </div>
                    <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center">
                      FB
                    </div>
                    <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center">
                      YT
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
