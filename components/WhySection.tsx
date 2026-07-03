import { Reveal, RevealImage, RevealItem, RevealStagger } from "@/app/motion";
import Image from "next/image";

const WhySection = () => {
  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-10 md:space-y-20">
          <Reveal className="flex flex-col md:flex-row gap-2 md:gap-0 md:items-end justify-between">
            <div className="space-y-2 md:space-y-4">
              <div className="text-xs md:text-base leading-150 text-black font-semibold">
                — VALUE —
              </div>
              <h3 className="text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]">
                Why Choose Alluna Pilates
              </h3>
            </div>
            <p className="md:mb-2 max-w-100 font-light text-grey text-xs md:text-base leading-150">
              Discover the transformative benefits of pilates for body, mind,
              and lifestyle.
            </p>
          </Reveal>
          <Reveal className="flex flex-col lg:flex-row gap-10" delay={0.08}>
            <RevealImage className="w-full lg:w-[520px] h-90 md:h-[520px] rounded-xl">
              <div className="relative overflow-hidden h-full w-full bg-gray-50 rounded-xl">
                <Image
                  src="/images/value.jpg"
                  alt="value_hero"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </RevealImage>
            <div className="flex-1">
              <RevealStagger
                fast
                className="grid grid-cols-1 md:grid-cols-2 gap-x-10"
              >
                <RevealItem
                  variant="blur"
                  className="py-6 md:py-10 border-t md:border-b border-black"
                >
                  <div className="space-y-8 md:space-y-10">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center">
                      <Image
                        src="/dumbbell.png"
                        alt="dumbbell icon"
                        height={24}
                        width={24}
                        className="w-5 h-5 md:w-6 md:h-6"
                      />
                    </div>
                    <div className="space-y-2 md:space-y-4">
                      <h4 className="text-black text-lg md:text-2xl leading-140 font-semibold">
                        Improved Core Strength
                      </h4>
                      <p className="text-grey text-xs md:text-base leading-150 font-light">
                        Develop strength and balance through precise,
                        core-centered movements.
                      </p>
                    </div>
                  </div>
                </RevealItem>
                <RevealItem
                  variant="blur"
                  className="py-6 md:py-10 border-t border-b border-black"
                >
                  <div className="space-y-8 md:space-y-10">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center">
                      <Image
                        src="/command.png"
                        alt="dumbbell icon"
                        height={24}
                        width={24}
                        className="w-5 h-5 md:w-6 md:h-6"
                      />
                    </div>
                    <div className="space-y-2 md:space-y-4">
                      <h4 className="text-black text-lg md:text-2xl leading-140 font-semibold">
                        Increased Flexibility
                      </h4>
                      <p className="text-grey text-xs md:text-base leading-150 font-light">
                        Expand your mobility with smooth and intentional motion
                        towards inner harmony.
                      </p>
                    </div>
                  </div>
                </RevealItem>
                <RevealItem
                  variant="blur"
                  className="py-6 md:py-10 border-b border-black"
                >
                  <div className="space-y-8 md:space-y-10">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center">
                      <Image
                        src="/bandage.png"
                        alt="dumbbell icon"
                        height={24}
                        width={24}
                        className="w-5 h-5 md:w-6 md:h-6"
                      />
                    </div>
                    <div className="space-y-2 md:space-y-4">
                      <h4 className="text-black text-lg md:text-2xl leading-140 font-semibold">
                        Better Posture
                      </h4>
                      <p className="text-grey text-xs md:text-base leading-150 font-light">
                        Align your spine and develop awareness for daily posture
                        improvements.
                      </p>
                    </div>
                  </div>
                </RevealItem>
                <RevealItem
                  variant="blur"
                  className="py-6 md:py-10 border-b border-black"
                >
                  <div className="space-y-8 md:space-y-10">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center">
                      <Image
                        src="/heart.png"
                        alt="dumbbell icon"
                        height={24}
                        width={24}
                        className="w-5 h-5 md:w-6 md:h-6"
                      />
                    </div>
                    <div className="space-y-2 md:space-y-4">
                      <h4 className="text-black text-lg md:text-2xl leading-140 font-semibold">
                        Low-Impact Fitness
                      </h4>
                      <p className="text-grey text-xs md:text-base leading-150 font-light">
                        Safe and effective Pilates workouts suitable for all
                        ages and levels.
                      </p>
                    </div>
                  </div>
                </RevealItem>
              </RevealStagger>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
