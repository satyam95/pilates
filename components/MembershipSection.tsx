import { Reveal, RevealItem, RevealStagger, TextReveal } from "@/app/motion";

const MembershipSection = () => {
  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-10 md:space-y-20">
          <Reveal className="space-y-2 md:space-y-4">
            <div className="text-center text-xs md:text-base leading-150 text-black font-semibold">
              — MEMBERSHIP —
            </div>
            <div className="space-y-2">
              <TextReveal
                as="h3"
                text="Join the Movement, Feel the Change"
                className="text-center text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]"
              />
              <p className="text-center font-light text-xs md:text-base leading-150 text-grey">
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
            <div className="bg-primary py-2 md:py-6 px-4 rounded-2xl">
              <RevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <RevealItem
                  variant="scale"
                  className="p-6 rounded-2xl card-lift"
                >
                  <div className="space-y-6 md:space-y-10">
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
                    <div className="border-t border-grey py-6 md:py-10">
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
                  <div className="space-y-6 md:space-y-10">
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
                    <div className="border-t border-grey py-6 md:py-10">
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
                  <div className="space-y-6 md:space-y-10">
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
                    <div className="border-t border-grey py-6 md:py-10">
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
  );
};

export default MembershipSection;
