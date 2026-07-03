import {
  HeroReveal,
  HeroStagger,
  ParallaxImage,
  RevealItem,
  TextReveal,
} from "@/app/motion";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative pt-[calc(4rem+5rem)] pb-50 overflow-hidden">
      <ParallaxImage className="-z-20">
        <Image
          src="/images/hero.jpg"
          alt="hero image"
          fill
          priority
          className="object-cover"
        />
      </ParallaxImage>
      <div className="absolute inset-0 bg-black/20 -z-10" />
      <div className="container relative z-10 mx-auto px-4 xl:px-0">
        <div className="space-y-12">
          <div className="space-y-10 md:space-y-12">
            <HeroReveal className="space-y-4">
              <TextReveal
                as="h2"
                text="Stronger Core, Stronger You"
                className="text-center text-[48px] md:text-[54px] lg:text-[64px] leading-120 tracking-[-2%] italic"
              />
              <p className="text-center font-light text-xs md:text-base leading-150 text-black max-w-155 mx-auto">
                Strengthen your body, calm your mind, and embrace mindful
                movement with our expert-led pilates sessions.
              </p>
            </HeroReveal>
            <HeroReveal
              delay={0.12}
              className="flex items-center justify-center"
            >
              <div className="bg-black py-3 px-6 md:px-8 md:py-4 rounded-full text-white text-xs md:text-base leading-150 font-semibold btn-interactive shimmer-btn">
                BOOK YOUR SESSION
              </div>
            </HeroReveal>
          </div>
          <HeroReveal delay={0.2} className="hidden md:block">
            <p className="font-light text-base leading-150 text-black">
              We don’t move to tire the body unnecessarily
            </p>
          </HeroReveal>
          <HeroReveal
            delay={0.28}
            className="hidden md:flex items-end justify-between"
          >
            <HeroStagger className="space-y-6">
              <RevealItem
                variant="left"
                className="flex items-center justify-between w-86 border-b border-black pb-4"
              >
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
              </RevealItem>
              <RevealItem
                variant="left"
                className="flex items-center justify-between w-86 border-b border-black pb-4"
              >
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
              </RevealItem>
              <RevealItem
                variant="left"
                className="flex items-center justify-between w-86 border-b border-black pb-4"
              >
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
              </RevealItem>
            </HeroStagger>
            <HeroReveal delay={0.4} className="space-y-4">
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
                <div className="text-[32px] leading-140 text-black">50+</div>
                <div className="font-light text-base leading-150 text-black">
                  Successful Body Transformations
                </div>
              </div>
            </HeroReveal>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
