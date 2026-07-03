import { Reveal } from "@/app/motion";
import Image from "next/image";

const CommunityForm = () => {
  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <Reveal className="bg-gray-200 p-6 md:p-10 rounded-2xl relative overflow-hidden">
          <Image
            src="/images/form-bg.jpg"
            alt="value_hero"
            fill
            priority
            className="object-cover"
          />
          <div className="relative z-10 flex flex-col md:flex-row w-full items-stretch items-start gap-10">
            <div className="md:w-1/2 flex flex-col justify-between">
              <div className="space-y-2 md:space-y-4">
                <div className="text-xs md:text-base leading-150 text-black font-semibold">
                  — JOIN THE ALLUNA COMMUNITY —
                </div>
                <h3 className="text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]">
                  Elevate Your Well-Being with Pilates
                </h3>
              </div>
              <div className="hidden md:block space-y-4">
                <div className="flex items-center gap-2">
                  <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center icon-btn">
                    IG
                  </div>
                  <div className="text-base leading-150 text-white font-semibold">
                    @alluna_pilates
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center icon-btn">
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
                  <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center icon-btn">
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
            <div className="md:w-1/2">
              <div className="bg-white p-4 md:p-10 rounded-2xl">
                <div className="space-y-8 md:space-y-10">
                  <div className="space-y-2 md:space-y-4">
                    <h4 className="text-black text-lg md:text-2xl leading-140 font-semibold">
                      Step Into Balance and Grace
                    </h4>
                    <p className="text-grey text-xs md:text-base leading-150 font-light">
                      Every moment you spend moving with awareness is a step
                      toward balance and inner harmony.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 md:gap-10">
                    <div className="border-b-[0.5px] border-grey input-focus">
                      <input
                        type="text"
                        placeholder="Name"
                        className="placeholder:text-grey placeholder:text-sm text-grey text-sm leading-150 font-light w-full outline-none py-4"
                      />
                    </div>
                    <div className="border-b-[0.5px] border-grey input-focus">
                      <input
                        type="text"
                        placeholder="Email"
                        className="placeholder:text-grey placeholder:text-sm text-grey text-sm leading-150 font-light w-full outline-none py-4"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1">
                    <div className="border-b-[0.5px] border-grey input-focus">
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
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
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
                    <div className="border-b-[0.5px] border-grey input-focus">
                      <textarea
                        rows={2}
                        placeholder="Message"
                        className="placeholder:text-grey placeholder:text-sm text-grey text-sm leading-150 font-light w-full outline-none py-4"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-start">
                    <div className="bg-black px-6 md:px-8 py-3 md:py-4 rounded-full text-white text-xs md:text-base leading-150 font-semibold btn-interactive">
                      RESERVE YOUR SPOT
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CommunityForm;
