"use client";

import { Reveal, RevealItem, RevealStagger } from "@/app/motion";
import { weeklySchedule } from "@/data";
import { useState } from "react";

const scheduleTabs = [
  "ALL",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const schedulePages = [
  ["MONDAY", "TUESDAY", "WEDNESDAY"],
  ["THURSDAY", "FRIDAY", "SATURDAY"],
];

const ScheduleSection = () => {
  const [activeScheduleTab, setActiveScheduleTab] = useState("ALL");
  const [schedulePage, setSchedulePage] = useState(0);

  const visibleSchedule =
    activeScheduleTab === "ALL"
      ? weeklySchedule.filter((day) =>
          schedulePages[schedulePage].includes(day.day),
        )
      : weeklySchedule.filter((day) => day.day === activeScheduleTab);

  const handlePreviousSchedule = () => {
    if (activeScheduleTab !== "ALL") return;

    setSchedulePage((prev) => Math.max(prev - 1, 0));
  };

  const handleNextSchedule = () => {
    if (activeScheduleTab !== "ALL") return;

    setSchedulePage((prev) => Math.min(prev + 1, schedulePages.length - 1));
  };

  return (
    <section className="py-8 md:py-15">
      <div className="container mx-auto px-4 xl:px-0">
        <Reveal className="bg-primary py-6 md:py-10 px-4 md:px-12 rounded-2xl">
          <div className="space-y-10 md:space-y-12">
            <div className="space-y-2 md:space-y-4">
              <div className="text-center text-xs md:text-base leading-150 text-black font-semibold">
                — SCHEDULE —
              </div>
              <h3 className="text-center text-[28px] md:text-[40px] lg:text-[54px] leading-130 text-black tracking-[-2%]">
                Find Your Perfect Schedule
              </h3>
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {scheduleTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveScheduleTab(tab);

                    if (tab === "ALL") return;

                    if (["MONDAY", "TUESDAY", "WEDNESDAY"].includes(tab)) {
                      setSchedulePage(0);
                    }

                    if (["THURSDAY", "FRIDAY", "SATURDAY"].includes(tab)) {
                      setSchedulePage(1);
                    }
                  }}
                  className={`rounded-full px-3 md:px-4 xl:px-6 py-1 md:py-2 text-xs md:text-base transition-all duration-300 cursor-pointer ${
                    activeScheduleTab === tab
                      ? "bg-black text-white font-semibold"
                      : "text-black font-light hover:bg-black hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="space-y-4">
              {activeScheduleTab === "SUNDAY" ? (
                <div className="py-20 text-center">
                  <h4 className="text-2xl font-semibold text-black">
                    No Classes Available
                  </h4>
                  <p className="mt-2 text-black/70">
                    There are currently no classes scheduled on Sunday.
                  </p>
                </div>
              ) : (
                visibleSchedule.map((day) => (
                  <div key={day.day} className="space-y-2">
                    <div className="rounded-t-lg bg-white/70 py-1 md:py-2 text-center text-sm md:text-base font-semibold text-black">
                      {day.day}
                    </div>

                    <div>
                      <RevealStagger fast>
                        {day.classes.map((item, rowIndex) => (
                          <div key={rowIndex}>
                            <RevealItem
                              key={item.id}
                              variant="fade"
                              className="hidden md:flex items-center justify-between px-2 py-4 border-b border-white/20 last:border-0 row-hover rounded-lg cursor-pointer"
                            >
                              <div className="w-[8%] text-base font-light">
                                {item.id}
                              </div>

                              <div className="w-[22%] text-base font-semibold">
                                {item.time}
                              </div>

                              <div className="w-[16%] text-base font-light">
                                {item.duration}
                              </div>

                              <div className="w-[18%] text-base font-light">
                                {item.trainer}
                              </div>

                              <div className="w-[20%] text-base font-semibold">
                                {item.className}
                              </div>

                              <div className="w-[12%] text-base font-light">
                                {item.studio}
                              </div>

                              <div className="w-[4%] flex justify-end">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black icon-btn">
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
                            </RevealItem>
                            <RevealItem
                              key={rowIndex}
                              variant="fade"
                              className="flex md:hidden items-start justify-between px-2 py-4 border-b border-white/20 last:border-0 row-hover rounded-lg cursor-pointer"
                            >
                              <div className="w-[8%] text-base font-light">
                                {item.id}
                              </div>
                              <div className="w-[80%] space-y-2 px-4">
                                <div className="text-xs font-semibold">
                                  {item.time}
                                </div>
                                <div className="text-xs font-light">
                                  {item.trainer}
                                </div>
                                <div className="text-xs font-semibold">
                                  {item.className}
                                </div>
                              </div>
                              <div className="w-[12%] flex justify-end">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black icon-btn">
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
                            </RevealItem>
                          </div>
                        ))}
                      </RevealStagger>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex items-center justify-between gap-6">
              <div className="flex-1 h-[2px] rounded-full bg-white/70 overflow-hidden">
                <div
                  className="h-full bg-black transition-all duration-500"
                  style={{
                    width: `${((schedulePage + 1) / schedulePages.length) * 100}%`,
                  }}
                />
              </div>
              <div className="flex items-center justify-center gap-3">
                <div
                  onClick={handlePreviousSchedule}
                  className={`w-10 h-10 rounded-full border border-black flex items-center justify-center transition-opacity icon-btn ${
                    activeScheduleTab !== "ALL" || schedulePage === 0
                      ? "opacity-40 pointer-events-none"
                      : "cursor-pointer"
                  }`}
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
                  onClick={handleNextSchedule}
                  className={`w-10 h-10 rounded-full bg-black flex items-center justify-center transition-opacity icon-btn ${
                    activeScheduleTab !== "ALL" ||
                    schedulePage === schedulePages.length - 1
                      ? "opacity-40 pointer-events-none"
                      : "cursor-pointer"
                  }`}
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
        </Reveal>
      </div>
    </section>
  );
};

export default ScheduleSection;
