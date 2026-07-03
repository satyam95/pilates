"use client";

import { HeaderReveal } from "@/app/motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <HeaderReveal
      className={`fixed left-1/2 -translate-x-1/2 w-full z-50 transition-all duration-500 ease-out ${
        scrolled ? "top-3" : "top-0"
      }`}
    >
      <div
        className={`transition-all duration-500 ${scrolled ? "px-4" : "px-0"}`}
      >
        <div
          className={`container mx-auto flex items-center justify-between rounded-full transition-all duration-500 ease-out ${
            scrolled
              ? "bg-white/90 backdrop-blur-lg shadow-xl px-6 py-3"
              : "bg-transparent px-4 xl:px-0 py-4"
          }`}
        >
          <Image src="/logo.png" alt="logo" width={168} height={32} className="h-6 w-32 md:h-8 m:w-42" />
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-4">
              <li className="text-base leading-150 font-semibold uppercase bg-white px-4 xl:px-6 py-2 rounded-full nav-link">
                Home
              </li>
              <li className="text-base leading-150 font-semibold uppercase px-4 xl:px-6 py-2 rounded-full nav-link">
                About
              </li>
              <li className="text-base leading-150 font-semibold uppercase px-4 xl:px-6 py-2 rounded-full nav-link">
                Classes
              </li>
              <li className="text-base leading-150 font-semibold uppercase px-4 xl:px-6 py-2 rounded-full nav-link">
                Contact
              </li>
            </ul>
          </nav>
          <div className="border border-black rounded-full py-2 px-4 text-black text-base leading-150 font-semibold hidden md:flex items-center gap-2 btn-interactive hover:bg-black hover:text-white">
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
          <div className="lg:hidden bg-white h-8 w-8 rounded-full flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-black"
            >
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          </div>
        </div>
      </div>
    </HeaderReveal>
  );
};

export default Header;
