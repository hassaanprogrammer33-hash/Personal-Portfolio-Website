import { useEffect, useState } from "react";
import architectureData from "./architectureData";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-javascript";
import { UseGlobal } from "./AppProvider";

const Architecture = ({ tierCount = 4 }) => {
  const { toggle } = UseGlobal();
  const [activeTier, setActiveTier] = useState(1);

  const activeData = architectureData.find((item) => {
    return item.id === activeTier;
  });

  const handleClick = (id) => {
    setActiveTier(id);
  };

    useEffect(() => {
    Prism.highlightAll();
  }, [activeData]);

  // toggle === true  -> Light Mode (default classes written directly in JSX)
  // toggle === false -> Dark Mode (added with !toggle; "!" makes the dark
  //                     class win over the light class for the same property)

  return (
    <section
      className={`w-full pt-28 sm:pt-32 bg-[#F7F7F5] pb-20 ${
        !toggle ? "!bg-[#0E0F13]" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
        {/* Architecture Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#818CF8]"></span>

              <span
                className={`rounded-md  px-2 py-1 font-mono text-xs font-semibold tracking-wider text-black ${
                  !toggle
                    ? "!rounded-none !bg-transparent !p-0 !text-gray-400"
                    : ""
                }`}
              >
                SYSTEM ARCHITECTURE
              </span>
            </div>

            <h2
              className={`mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-5xl ${
                !toggle ? "!text-white" : ""
              }`}
            >
              MERN Stack Architecture
            </h2>

            <p
              className={`mt-3 max-w-3xl rounded-md  px-3 py-2 text-sm leading-7 text-gray-600 sm:text-base ${
                !toggle
                  ? "!rounded-none !bg-transparent !p-0 !text-gray-400"
                  : ""
              }`}
            >
              Unified JavaScript/TypeScript engineering from browser DOM to
              database engine, eliminating context switching and establishing
              type safety.
            </p>
          </div>

          {/* Right Badge */}
          <div
            className={`mb-1 w-fit shrink-0 rounded-lg border border-gray-200 bg-white px-4 py-2 ${
              !toggle ? "!border-white/10 !bg-white/[0.02]" : ""
            }`}
          >
            <span
              className={`font-mono text-sm text-gray-600 ${
                !toggle ? "!text-gray-400" : ""
              }`}
            >
              {tierCount} Integrated Tiers
            </span>
          </div>
        </div>

        {/* Header Divider */}
        <div
          className={`mt-8 border-t  border-gray-300 ${
            !toggle ? "!border-white/10" : ""
          }`}
        ></div>

        <div className="grid grid-cols-1 gap-5 pt-15 pb-6 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {/* Single Architecture Card */}
          {architectureData.map((item) => {
            return (
              <div
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`rounded-2xl ${
                  activeTier === item.id
                    ? "border-2 border-indigo-500"
                    : "border border-gray-200"
                }  bg-white p-4 cursor-pointer ${
                  !toggle
                    ? `!bg-[#151419] ${
                        activeTier === item.id
                          ? "!border-[#818CF8]"
                          : "!border-gray-400"
                      }`
                    : ""
                }`}
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-[#F7F7F5] font-mono text-lg font-bold ${
                      activeTier === item.id
                        ? "text-indigo-500"
                        : "text-[#818CF8]"
                    } ${
                      !toggle
                        ? "!border-[#4033A0] !bg-[#211B3A] !text-[#818CF8]"
                        : ""
                    }`}
                  >
                    {item.icon}
                  </div>

                  <span
                    className={`font-mono text-xs tracking-wider text-gray-500 ${
                      !toggle ? "!text-gray-400" : ""
                    }`}
                  >
                    {item.tier}
                  </span>
                </div>

                {/* Card Content */}
                <div className="mt-2">
                  <h3
                    className={`text-lg font-bold text-black ${
                      !toggle ? "!text-white" : ""
                    }`}
                  >
                    {item.name}
                  </h3>

                  <p
                    className={`mt-1 font-mono text-sm text-gray-500 ${
                      !toggle ? "!text-gray-400" : ""
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto w-full">
          <div
            className={`grid grid-cols-1 gap-8 rounded-md border border-transparent bg-white shadow-sm p-5 sm:p-7 lg:grid-cols-2 lg:gap-10 lg:p-10 ${
              !toggle
                ? "!rounded-2xl !border-white/10 !bg-[#111216] !shadow-none"
                : ""
            }`}
          >
            {/* LEFT SIDE: Architecture Information */}
            <div className="min-w-0">
              {/* Title */}
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-2xl font-bold text-indigo-500 ${
                    !toggle ? "!text-[#818CF8]" : ""
                  }`}
                >
                  {activeData.icon}
                </span>

                <div>
                  <h3
                    className={`text-xl font-bold text-black sm:text-2xl ${
                      !toggle ? "!text-white" : ""
                    }`}
                  >
                    {activeData.name}
                  </h3>

                  <p
                    className={`mt-1 font-mono text-sm text-gray-600 ${
                      !toggle ? "!text-gray-400" : ""
                    }`}
                  >
                    {activeData.subtitle}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p
                className={`mt-4 text-sm leading-7 text-gray-600 sm:text-base ${
                  !toggle ? "!text-gray-400" : ""
                }`}
              >
                {activeData.description}
              </p>

              {/* Architectural Principles */}
              <div
                className={`font-mono text-black pt-8 pb-5 ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                Architectural Principles
                {activeData.principles.map((item) => {
                  return (
                    <li
                      key={item}
                      className={`flex items-start text-gray-600 gap-3 ${
                        !toggle ? "!text-gray-400" : ""
                      }`}
                    >
                      <span
                        className={`mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-500 ${
                          !toggle ? "!bg-[#818CF8]" : ""
                        }`}
                      ></span>
                      <span>{item}</span>
                    </li>
                  );
                })}
              </div>
            </div>

            {/* RIGHT SIDE: Code Editor */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0D0E12]">
              {/* Editor Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#17171D] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#FF5F57]"></span>
                  <span className="h-3.5 w-3.5 rounded-full bg-[#FEBC2E]"></span>
                  <span className="h-3.5 w-3.5 rounded-full bg-[#28C840]"></span>
                </div>

                <div className="min-w-0 max-w-[55vw] rounded-md border border-white/10 bg-[#0D0E12] px-3 py-1.5 sm:max-w-none">
                  <span className="font-mono flex items-center text-xs text-gray-400">
                    <span className="mr-2 text-[#818CF8]">●</span>
                    <span className="truncate" title={activeData.fileName}>
                      {activeData.fileName}
                    </span>
                  </span>
                </div>

                <span className="font-mono text-[10px] text-gray-400 sm:text-xs">
                  {activeData.language}
                </span>
              </div>

              {/* Code Content */}
              <div
                className="overflow-x-auto px-3 py-5 sm:px-6 sm:py-7"
                tabIndex={0}
                aria-label={`Scrollable code sample for ${activeData.fileName}`}
              >
                <pre className="w-max min-w-full text-white font-mono text-[11px] leading-[2.1] sm:text-sm">
                  <code className="language-javascript">{activeData.code}</code>
                </pre>
              </div>

              {/* Editor Footer */}
              <div className="flex items-center justify-between border-t border-white/10 bg-[#0A0B0E] px-4 py-3 sm:px-5">
                <span className="font-mono text-[10px] text-gray-400 sm:text-xs">
                  Spaces: 2
                </span>

                <span className="font-mono text-[10px] text-gray-400 sm:text-xs">
                  MERN Architecture Tier
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;