import { Reveal, TextReveal } from "@/app/motion";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-black">
      <div className="container mx-auto px-4 xl:px-0">
        <Reveal className="py-12 md:py-20">
          <div className="space-y-6 md:space-y-10">
            <TextReveal
              as="h3"
              text="Subscribe Our Newsletter"
              className="text-center text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-white tracking-[-2%]"
              delay={0.1}
            />
            <div className="max-w-100 border border-grey p-2 pl-6 rounded-full mx-auto flex items-center justify-between input-focus">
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
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center icon-btn">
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
            <div className="flex items-center justify-center flex-wrap gap-3 md:gap-10">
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
        </Reveal>
        <Reveal className="py-12 md:py-20 border-t border-grey" delay={0.06}>
          <div className="flex flex-col lg:flex-row items-stretch items-start justify-between gap-12 lg:gap-0">
            <div className="w-full lg:w-80 xl:w-100 flex flex-col justify-between">
              <div className="space-y-6">
                <Image
                  src="/logo-white.png"
                  alt="logo"
                  width={215}
                  height={40}
                />
                <div className="text-white text-xs md:text-base leading-150 font-light">
                  Strengthen your body, calm your mind, and embrace mindful
                  movement with our expert-led pilates sessions.
                </div>
              </div>
              <div className="hidden lg:block text-white text-base leading-150 font-semibold">
                © 2035 Alluna Pilates Studio. All Rights Reserved.
              </div>
            </div>
            <div className="w-full lg:w-160 xl:w-170 space-y-12">
              <div className="flex items-center md:justify-between flex-wrap gap-3">
                <div className="text-xs md:text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full btn-interactive hover:bg-white hover:text-black">
                  HOME
                </div>
                <div className="text-xs md:text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full btn-interactive hover:bg-white hover:text-black">
                  ABOUT
                </div>
                <div className="text-xs md:text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full btn-interactive hover:bg-white hover:text-black">
                  SCHEDULE
                </div>
                <div className="text-xs md:text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full btn-interactive hover:bg-white hover:text-black">
                  CLASSES
                </div>
                <div className="text-xs md:text-base text-white leading-150 font-semibold border border-white py-2 px-6 rounded-full btn-interactive hover:bg-white hover:text-black">
                  CONTACT
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-0">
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
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-0">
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
                  Alluna Pilates Studio, 123 Elm Street, Suite 400, New York, NY
                  10001, USA
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center icon-btn">
                    IG
                  </div>
                  <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center icon-btn">
                    FB
                  </div>
                  <div className="bg-white h-10 w-10 rounded-full text-black text-base leading-150 flex items-center justify-center icon-btn">
                    YT
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:hidden text-white text-sm md:text-base leading-150 md:font-semibold">
              © 2035 Alluna Pilates Studio. All Rights Reserved.
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};

export default Footer;
