import { Reveal, RevealItem, RevealStagger } from "@/app/motion";
import Image from "next/image";

const VideoSection = () => {
  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <Reveal className="h-100 md:h-175 bg-gray-200 w-full rounded-2xl p-6 md:p-10 relative overflow-hidden">
          <Image
            src="/images/video-bg.jpg"
            alt="value_hero"
            fill
            priority
            className="object-cover"
          />
          <div className="relative z-10 flex flex-col justify-between h-full">
            <RevealStagger fast className="space-y-20">
              <RevealItem variant="blur">
                <h3 className="max-w-162 text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-white tracking-[-2%]">
                  Move with Strength and Graceful Serenity
                </h3>
              </RevealItem>
              <RevealItem variant="fade" className="hidden md:block">
                <div className="text-base leading-150 text-white font-semibold">
                  — MINDFUL MOVEMENT JOURNEY —
                </div>
              </RevealItem>
            </RevealStagger>
            <Reveal
              className="flex items-center justify-between"
              delay={0.12}
              blur={false}
            >
              <p className="hidden md:block max-w-96 text-base leading-150 text-white font-light">
                Flow through each exercise to build core strength, flexibility,
                and find inner balance.
              </p>
              <div className="flex items-center gap-4">
                <div className="bg-white px-3 py-2 md:px-6 md:py-4 rounded-full text-black text-xs md:text-base leading-150 font-semibold flex items-center justify-center gap-2 md:gap-4 btn-interactive shimmer-btn">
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
                    className="text-black w-5 h-5 md:w-6 md:h-6"
                  >
                    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                  </svg>
                  WATCH VIDEO
                </div>
                <div className="h-9 w-9 md:h-14 md:w-14 rounded-full border border-white flex items-center justify-center icon-btn hover:bg-white/10 play-pulse">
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
                    className="text-white w-5 h-5 md:w-6 md:h-6"
                  >
                    <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                    <path d="M16 9a5 5 0 0 1 0 6" />
                    <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
                  </svg>
                </div>
              </div>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default VideoSection;
