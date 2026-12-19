import React from "react";
import { Code2, Server, Database, Wrench, Layers, Compass } from "lucide-react";
import { skillsData } from "./skillsData";
import { UseGlobal } from "./AppProvider";

export const SkillsSection = () => {
  const { toggle } = UseGlobal();

  // toggle === true  -> Light Mode (default classes written directly in JSX)
  // toggle === false -> Dark Mode (original dark colors, added with !toggle;
  //                     "!" makes the dark class win over the light class)

  const iconMap = {
    Layout: Code2,
    Server: Server,
    Database: Database,
    Wrench: Wrench,
    Layers: Layers,
    Compass: Compass,
  };

  return (
    <section
      id="skills"
      className={`py-20 lg:py-28 bg-[#F7F7F5] border-b border-[#E8E8E8] ${
        !toggle ? "!bg-[#0E0F13] !border-[#222429]" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E8E8E8] gap-4 ${
            !toggle ? "!border-[#222429]" : ""
          }`}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`w-1.5 h-1.5 rounded-full bg-indigo-600 ${
                  !toggle ? "!bg-indigo-400" : ""
                }`}
              ></span>
              <span
                className={`font-mono text-xs font-semibold uppercase tracking-wider text-gray-400 ${
                  !toggle ? "!text-[#A1A1AA]" : ""
                }`}
              >
                Skills & Stack
              </span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-[#000000] tracking-tight ${
                !toggle ? "!text-[#EDEDED]" : ""
              }`}
            >
              Technologies & Tools
            </h2>
            <p
              className={`text-base text-gray-400 mt-2 max-w-2xl leading-relaxed ${
                !toggle ? "!text-[#A1A1AA]" : ""
              }`}
            >
              The primary technologies, libraries, and tools I use to design and
              build web software.
            </p>
          </div>

          <div
            className={`text-xs font-mono text-gray-500 bg-[#FFFFFF] border border-gray-200 px-3 py-1.5 rounded-md self-start md:self-auto ${
              !toggle ? "!text-[#A1A1AA] !bg-[#131418] !border-[#222429]" : ""
            }`}
          >
            MERN & Beyond
          </div>
        </div>

        {/* PRIMARY STACK FOCUS (MERN) */}
        <div className="mb-14">
          <span
            className={`font-mono text-xs uppercase tracking-wider text-[#000000] font-semibold block mb-4 ${
              !toggle ? "!text-[#EDEDED]" : ""
            }`}
          >
            Core Stack (MERN)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillsData.coreStack.map((item) => (
              <div
                key={item.name}
                className={`p-5 rounded-md bg-white border border-transparent relative overflow-hidden flex flex-col justify-between shadow-sm ${
                  !toggle
                    ? "!rounded-xl !bg-[#111216] !border-[#222429]"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`w-8 h-8 rounded-md bg-[#F7F7F5] border border-transparent flex items-center justify-center font-mono font-bold text-indigo-500 text-sm ${
                        !toggle
                          ? "!bg-[#181920] !border-[#282B34] !text-indigo-400"
                          : ""
                      }`}
                    >
                      {item.letter}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono bg-[#F2F2F0] text-[#4B5563] ${
                        !toggle ? "!bg-[#181920] !text-[#A1A1AA]" : ""
                      }`}
                    >
                      {item.level}
                    </span>
                  </div>
                  <h3
                    className={`font-bold text-base text-[#000000] ${
                      !toggle ? "!text-[#EDEDED]" : ""
                    }`}
                  >
                    {item.name}
                  </h3>
                  <span
                    className={`text-xs font-mono text-indigo-500 block mb-2 ${
                      !toggle ? "!text-indigo-400" : ""
                    }`}
                  >
                    {item.role}
                  </span>
                  <p
                    className={`text-xs text-gray-400 leading-relaxed ${
                      !toggle ? "!text-[#A1A1AA]" : ""
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CATEGORIZED SKILLS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.categories.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            const isAdditional = category.title.includes("Additional");

            return (
              <div
                key={category.title}
                className={`p-6 rounded-md bg-white border border-transparent flex flex-col justify-between shadow-sm ${
                  !toggle
                    ? "!rounded-xl !bg-[#111216] !border-[#222429]"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`p-2 rounded-md bg-[#F7F7F5] border border-transparent text-indigo-500 ${
                        !toggle
                          ? "!bg-[#181920] !border-[#282B34] !text-[#EDEDED]"
                          : ""
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4
                        className={`text-sm font-bold text-[#000000] ${
                          !toggle ? "!text-[#EDEDED]" : ""
                        }`}
                      >
                        {category.title}
                      </h4>
                      <p
                        className={`text-[11px] text-gray-400 leading-tight ${
                          !toggle ? "!text-[#A1A1AA]" : ""
                        }`}
                      >
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills Chips */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-2.5 py-1 rounded text-xs font-mono transition-colors flex items-center gap-1.5 ${
                          skill.highlighted
                            ? `bg-[#F2F2F0] text-[#171717] border border-[#D4D4D4] font-medium ${
                                !toggle
                                  ? "!bg-[#181920] !text-[#EDEDED] !border-[#323640]"
                                  : ""
                              }`
                            : `bg-white text-[#666666] border border-[#E8E8E8] ${
                                !toggle
                                  ? "!bg-[#131418] !text-[#A1A1AA] !border-[#222429]"
                                  : ""
                              }`
                        }`}
                      >
                        {skill.name}
                        {skill.note && (
                          <span
                            className={`text-[9px] text-[#595959] uppercase ${
                              !toggle ? "!text-[#A1A1AA]" : ""
                            }`}
                          >
                            ({skill.note})
                          </span>
                        )}
                        {skill.status && (
                          <span
                            className={`text-[9px] px-1 py-0.2 rounded bg-indigo-50 text-indigo-600 ${
                              !toggle
                                ? "!bg-indigo-950/50 !text-indigo-400"
                                : ""
                            }`}
                          >
                            {skill.status}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {isAdditional && (
                  <div
                    className={`mt-4 pt-3 border-t border-[#E8E8E8] text-[10px] text-[#595959] font-mono ${
                      !toggle ? "!border-[#222429] !text-[#A1A1AA]" : ""
                    }`}
                  >
                    * MERN is my core stack, with relational databases used
                    where needed.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;