import { CountUp, Reveal, RevealItem, RevealStagger } from "@/app/motion";
import Image from "next/image";

const StatsSection = () => {
  return (
    <section className="pt-16 md:pt-30 pb-8 md:pb-15">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-10 md:space-y-20">
          <Reveal className="space-y-6 md:space-y-10">
            <div className="text-center text-xs md:text-base leading-150 text-black font-semibold">
              — IMPACT —
            </div>
            <h4 className="text-center max-w-[1034px] mx-auto text-[20px] md:text-[32px] leading-[140%] text-black">
              A growing community dedicated{" "}
              <span className="inline-flex align-middle md:py-1 px-2.5 md:px-3.5 bg-primary rounded-full mx-1">
                <Image
                  src="/lotus.png"
                  alt="lotus icon"
                  width={24}
                  height={24}
                  className="w-5 h-5 md:w-6 md:h-6"
                />
              </span>{" "}
              to health and wellness, empowering each other to build{" "}
              <span className="text-grey">
                strength, find balance, and embrace mindful{" "}
                <span className="inline-flex w-10 md:w-15 h-5 md:h-8 align-middle py-1 px-3.5 bg-primary rounded-full mx-1">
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
          </Reveal>
          {/* <RevealLine className="max-w-[1000px] mx-auto" delay={0.1} /> */}
          <RevealStagger className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 lg:gap-25">
            <RevealItem variant="scale" className="space-y-2">
              <h3 className="text-center text-[28px] md:text-[54px] leading-130 text-black tracking-[-2%]">
                <CountUp to={10} />
              </h3>
              <p className="text-center font-light text-grey text-xs md:text-base leading-150">
                Certified pilates instructors team
              </p>
            </RevealItem>
            <RevealItem variant="scale" className="space-y-2">
              <h3 className="text-center text-[28px] md:text-[54px] leading-130 text-black tracking-[-2%]">
                <CountUp to={8} suffix="+" />
              </h3>
              <p className="text-center font-light text-grey text-xs md:text-base leading-150">
                Years of experience in pilates practice
              </p>
            </RevealItem>
            <RevealItem variant="scale" className="space-y-2">
              <h3 className="text-center text-[28px] md:text-[54px] leading-130 text-black tracking-[-2%]">
                <CountUp to={35} />
              </h3>
              <p className="text-center font-light text-grey text-xs md:text-base leading-150">
                Empowering weekly pilates practice
              </p>
            </RevealItem>
            <RevealItem variant="scale" className="space-y-2">
              <h3 className="text-center text-[28px] md:text-[54px] leading-130 text-black tracking-[-2%]">
                <CountUp to={120} suffix="+" />
              </h3>
              <p className="text-center font-light text-grey text-xs md:text-base leading-150">
                Empowered pilates members community
              </p>
            </RevealItem>
          </RevealStagger>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
