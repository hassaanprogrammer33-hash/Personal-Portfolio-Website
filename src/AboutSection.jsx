
import React from "react";
import { Terminal } from "lucide-react";
import { UseGlobal } from "./AppProvider";

export const AboutSection = () => {
  const { toggle } = UseGlobal();

  const principles = [
    {
      title: "Reliable Code",
      desc: "Choosing clean, maintainable patterns over fleeting hype. Modular components, clear state, and readable logic.",
    },
    {
      title: "Real-World Focus",
      desc: "Building software that solves actual operational bottlenecks instead of making shallow demo projects.",
    },
    {
      title: "Fast & Responsive",
      desc: "Optimizing render cycles, lightweight bundle sizes, database indexing, and smooth mobile usability.",
    },
  ];

  return (
    <section
      id="about"
      className={`py-20 lg:py-28 border-b ${
        toggle
          ? "bg-[#F7F7F5] border-[#E5E7EB]"
          : "bg-[#0E0F13] border-[#222429]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  toggle ? "bg-indigo-500" : "bg-indigo-400"
                }`}
              ></span>

              <span
                className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                  toggle ? "text-[#9CA3AF]" : "text-[#A1A1AA]"
                }`}
              >
                Development Focus
              </span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-bold tracking-tight ${
                toggle ? "text-black" : "text-[#EDEDED]"
              }`}
            >
              Focused on Building Useful APIs
            </h2>

            <div
              className={`space-y-4 text-sm sm:text-base leading-relaxed ${
                toggle ? "text-gray-600" : "text-[#A1A1AA]"
              }`}
            >
              <p>
                Hi, I am{" "}
                <strong
                  className={
                    toggle ? "text-black" : "text-[#EDEDED]"
                  }
                >
                  Muhammad Hassaan
                </strong>
                , also known as{" "}
                <strong
                  className={
                    toggle ? "text-black" : "text-[#EDEDED]"
                  }
                >
                  Muhammad SANO
                </strong>
                .
              </p>

              <p>
                I work primarily with the MERN stack (MongoDB, Express, React,
                and Node.js). On the frontend, I focus on building responsive,
                clean user interfaces with React and Tailwind CSS. On the
                backend, I write organized REST APIs, handle database
                modeling, and make sure features run reliably under real usage.
              </p>

              <p>
                I enjoy tackling real operational challenges, including
                offline-capable restaurant POS systems built to survive
                internet drops and full-stack business web applications.
              </p>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {principles.map((p, idx) => (
                <div
                  key={idx}
                  className={`p-4 shadow-sm ${
                    toggle
                      ? "rounded-md bg-white border border-transparent"
                      : "rounded-xl bg-[#111216] border border-[#222429]"
                  }`}
                >
                  <h3
                    className={`text-xs font-bold mb-1.5 ${
                      toggle ? "text-black" : "text-[#EDEDED]"
                    }`}
                  >
                    {p.title}
                  </h3>

                  <p
                    className={`text-[11px] leading-relaxed ${
                      toggle ? "text-gray-600" : "text-[#A1A1AA]"
                    }`}
                  >
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Specialization Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className={`p-6 shadow-sm ${
                toggle
                  ? "rounded-md bg-white border border-transparent"
                  : "rounded-2xl bg-[#111216] border border-[#222429]"
              }`}
            >
              <span
                className={`text-xs font-mono uppercase tracking-wider font-semibold block mb-4 ${
                  toggle ? "text-black" : "text-[#EDEDED]"
                }`}
              >
                Specialization Summary
              </span>

              <div className="space-y-3.5 font-mono text-xs">
                <div
                  className={`flex flex-col gap-1 pb-3 border-b sm:flex-row sm:items-center sm:justify-between ${
                    toggle ? "border-[#E5E7EB]" : "border-[#222429]"
                  }`}
                >
                  <span
                    className={toggle ? "text-gray-600" : "text-[#A1A1AA]"}
                  >
                    Primary Stack
                  </span>

                  <span
                    className={`font-semibold ${
                      toggle ? "text-black" : "text-[#EDEDED]"
                    }`}
                  >
                    MERN (Mongo, Express, React, Node)
                  </span>
                </div>

                <div
                  className={`flex flex-col gap-1 pb-3 border-b sm:flex-row sm:items-center sm:justify-between ${
                    toggle ? "border-[#E5E7EB]" : "border-[#222429]"
                  }`}
                >
                  <span
                    className={toggle ? "text-gray-600" : "text-[#A1A1AA]"}
                  >
                    Frontend Focus
                  </span>

                  <span
                    className={`font-medium ${
                      toggle ? "text-gray-700" : "text-[#EDEDED]"
                    }`}
                  >
                    React.js, SPA, Tailwind CSS
                  </span>
                </div>

                <div
                  className={`flex flex-col gap-1 pb-3 border-b sm:flex-row sm:items-center sm:justify-between ${
                    toggle ? "border-[#E5E7EB]" : "border-[#222429]"
                  }`}
                >
                  <span
                    className={toggle ? "text-gray-600" : "text-[#A1A1AA]"}
                  >
                    Backend Focus
                  </span>

                  <span
                    className={`font-medium ${
                      toggle ? "text-gray-700" : "text-[#EDEDED]"
                    }`}
                  >
                    Node.js, Express, REST APIs
                  </span>
                </div>

                <div
                  className={`flex flex-col gap-1 pb-3 border-b sm:flex-row sm:items-center sm:justify-between ${
                    toggle ? "border-[#E5E7EB]" : "border-[#222429]"
                  }`}
                >
                  <span
                    className={toggle ? "text-gray-600" : "text-[#A1A1AA]"}
                  >
                    Data Persistence
                  </span>

                  <span
                    className={`font-medium ${
                      toggle ? "text-black" : "text-[#EDEDED]"
                    }`}
                  >
                    MongoDB, SQLite & MySQL
                  </span>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <span
                    className={toggle ? "text-gray-600" : "text-[#A1A1AA]"}
                  >
                    Availability
                  </span>

                  <span
                    className={`flex items-center gap-1.5 font-medium ${
                      toggle ? "text-green-500" : "text-emerald-400"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Targeting Full Stack Role */}
            <div
              className={`p-4 rounded-xl text-xs font-mono flex items-center gap-3 ${
                toggle
                  ? "bg-white text-[#9CA3AF] border border-transparent"
                  : "bg-[#111216] text-[#A1A1AA] border border-[#222429]"
              }`}
            >
              <Terminal
                className={`w-4 h-4 shrink-0 ${
                  toggle ? "text-indigo-500" : "text-indigo-400"
                }`}
              />

              <span>
                Targeting full-stack roles at product companies, high-growth
                startups, and engineering teams.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
