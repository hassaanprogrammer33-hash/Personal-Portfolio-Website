
import React from "react";
import { Calendar, MapPin } from "lucide-react";
import { experienceData } from "./experienceData";
import { UseGlobal } from "./AppProvider";

export const ExperienceTimeline = () => {
  const { toggle } = UseGlobal();

  return (
    <section
      id="experience"
      className={`py-20 lg:py-28 border-b ${
        toggle
          ? "bg-[#FFFFFF] border-[#E8E8E8]"
          : "bg-[#090A0C] border-[#222429]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b gap-4 ${
            toggle ? "border-[#E8E8E8]" : "border-[#222429]"
          }`}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  toggle ? "bg-indigo-400" : "bg-indigo-400"
                }`}
              ></span>

              <span
                className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                  toggle ? "text-[#9CA3AF]" : "text-[#A1A1AA]"
                }`}
              >
                Experience
              </span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${
                toggle ? "text-black" : "text-[#EDEDED]"
              }`}
            >
              Work & Experience
            </h2>

            <p
              className={`text-base mt-2 max-w-2xl leading-relaxed ${
                toggle ? "text-[#9CA3AF]" : "text-[#A1A1AA]"
              }`}
            >
              My journey building real-world products, client projects, and
              full-stack applications.
            </p>
          </div>

          <div
            className={`text-xs font-mono px-3 py-1.5 rounded-md self-start md:self-auto border ${
              toggle
                ? "text-[#9CA3AF] bg-[#F7F7F5] border-[#E5E7EB]"
                : "text-[#A1A1AA] bg-[#131418] border-[#222429]"
            }`}
          >
            Production Experience
          </div>
        </div>

        {/* Timeline Container */}
        <div
          className={`relative border-l ml-4 sm:ml-6 space-y-10 ${
            toggle ? "border-[#E5E7EB]" : "border-[#222429]"
          }`}
        >
          {experienceData.map((item, idx) => {
            return (
              <div key={idx} className="relative pl-6 sm:pl-8 group">
                {/* Timeline Node */}
                <div
                  className={`absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full border-2 ${
                    toggle
                      ? "bg-white border-indigo-400"
                      : "bg-[#090A0C] border-indigo-400"
                  }`}
                />

                {/* Experience Card */}
                <div
                  className={`p-6 sm:p-7 shadow-sm ${
                    toggle
                      ? "rounded-md bg-white border border-transparent"
                      : "rounded-xl bg-[#111216] border border-[#222429]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <span
                        className={`text-xs font-mono font-semibold ${
                          toggle ? "text-indigo-500" : "text-indigo-400"
                        }`}
                      >
                        {item.type}
                      </span>

                      <h3
                        className={`text-lg font-bold mt-0.5 ${
                          toggle ? "text-black" : "text-[#EDEDED]"
                        }`}
                      >
                        {item.role}
                      </h3>

                      <div
                        className={`flex flex-wrap items-center gap-3 text-xs mt-1 font-mono ${
                          toggle ? "text-gray-600" : "text-[#A1A1AA]"
                        }`}
                      >
                        <span
                          className={`font-semibold ${
                            toggle ? "text-black" : "text-[#EDEDED]"
                          }`}
                        >
                          {item.company}
                        </span>

                        <span>•</span>

                        <span className="flex items-center gap-1">
                          <MapPin
                            className={`w-3 h-3 ${
                              toggle ? "text-[#9CA3AF]" : "text-[#A1A1AA]"
                            }`}
                          />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-md border text-xs font-mono self-start sm:self-auto ${
                        toggle
                          ? "bg-white border-[#E8E8E8] text-black"
                          : "bg-[#181920] border-[#282B34] text-[#A1A1AA]"
                      }`}
                    >
                      <Calendar
                        className={`w-3.5 h-3.5 ${
                          toggle ? "text-indigo-500" : "text-indigo-400"
                        }`}
                      />

                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul
                    className={`space-y-2 mt-4 pt-4 ${
                      toggle
                        ? "bg-white border border-[#F3F4F6] rounded-md p-4"
                        : "border-t border-[#222429]"
                    }`}
                  >
                    {item.highlights.map((h, hIdx) => (
                      <li
                        key={hIdx}
                        className={`text-xs sm:text-sm flex items-start gap-2.5 ${
                          toggle ? "text-gray-600" : "text-[#A1A1AA]"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                            toggle ? "bg-indigo-400" : "bg-indigo-400"
                          }`}
                        />

                        <span className="leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Engineering Milestones Chips */}
                  {item.milestones && (
                    <div
                      className={`mt-4 pt-4 border-t flex flex-wrap items-center gap-1.5 ${
                        toggle ? "border-[#E8E8E8]" : "border-[#222429]"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-mono font-semibold mr-1 uppercase tracking-wider ${
                          toggle ? "text-black" : "text-[#EDEDED]"
                        }`}
                      >
                        Key Areas:
                      </span>

                      {item.milestones.map((m, mIdx) => (
                        <span
                          key={mIdx}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                            toggle
                              ? "bg-white border-[#E8E8E8] text-[#9CA3AF]"
                              : "bg-[#181920] border-[#282B34] text-[#A1A1AA]"
                          }`}
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
