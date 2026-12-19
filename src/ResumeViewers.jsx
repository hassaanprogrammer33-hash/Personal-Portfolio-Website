import React, { useRef, useState } from "react";
import {
  FileText,
  Download,
  Maximize2,
  Minimize2,
  X,
  Copy,
  Mail,
  Eye,
  LayoutList,
  Check,
} from "lucide-react";

import CV from "./images/Muhammad_Hassaan_CV.pdf";
import { UseGlobal } from "./AppProvider";

const ResumeViewer = () => {
  const dialogRef = useRef(null);

  const pdfRef = useRef(null);

  const [activeTab, setActiveTab] = useState("pdf");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Apna actual email add karein
  const email = "hassaanprogrammer33@gmail.com";
  const github = "https://github.com/hassaanprogrammer33-hash";
  // Yahan apna LinkedIn profile link daalein (khali ho to chip nahi dikhega)
  const linkedin = "";

  // Open Dialog
  const openResume = () => {
    dialogRef.current?.showModal();
  };

  // Close Dialog
  const closeResume = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }

    dialogRef.current?.close();
    setIsFullscreen(false);
  };

  // Fullscreen Function
  const handleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        const element =
          activeTab === "pdf" ? pdfRef.current : dialogRef.current;

        if (element) {
          await element.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error("Fullscreen Error:", error);
    }
  };

  // Copy Email
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy Error:", error);
    }
  };

  const { toggle } = UseGlobal();

  const skillGroups = [
    {
      title: "Primary Stack",
      highlight: true,
      items: ["MongoDB", "Express.js", "React.js", "Node.js"],
    },
    {
      title: "Frontend Engineering",
      items: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "jQuery",
        "AJAX",
        "Responsive Web Design",
      ],
    },
    {
      title: "Backend & Security",
      items: [
        "Node.js",
        "Express.js",
        "PHP",
        "REST APIs",
        "JWT",
        "Middleware",
        "CRUD Operations",
      ],
    },
    {
      title: "Tools & Persistence",
      items: ["MySQL", "MongoDB", "Git", "GitHub", "npm", "Vite", "VS Code"],
    },
  ];

  return (
    <>
      {/* Open Resume Button */}
      <button
        onClick={openResume}
        className={`flex cursor-pointer ${toggle ? "text-gray-600 bg-gray-100 " : "text-white bg-[#17181D]"} items-center gap-2 rounded-lg  px-1.5 py-2 text-sm font-medium  transition`}
      >
        <FileText size={17} />
        Resume
      </button>

      {/* Resume Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setIsFullscreen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeResume();
          }
        }}
        className="m-auto h-[95vh] w-[96vw] max-w-[1400px] overflow-hidden rounded-2xl border border-[#303238] bg-[#0E0F13] p-0 text-white shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col">
          {/* Header (charcoal) */}
          <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-[#303238] bg-[#1C1D22] px-3 py-3 sm:px-5 sm:py-4">
            {/* Profile */}
            <div className="order-1 flex min-w-0 flex-1 items-center gap-3 lg:flex-none">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#303238] bg-[#17181D]">
                <FileText size={21} />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h2 className="truncate text-sm font-bold sm:text-base">
                    Muhammad Hassaan
                  </h2>

                  <span className="rounded-md bg-[#303238] px-2 py-1 text-[10px] font-semibold text-gray-300">
                    Curriculum Vitae
                  </span>
                </div>

                <p className="truncate text-xs text-gray-400">
                  Junior Full Stack Developer · MERN Stack
                </p>
              </div>
            </div>

            {/* Tabs (own row on small screens) */}
            <div className="order-3 flex w-full items-center rounded-lg border border-[#303238] bg-[#0B0C10] p-1 lg:order-2 lg:w-auto">
              <button
                onClick={() => setActiveTab("pdf")}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2 text-sm transition lg:flex-none ${
                  activeTab === "pdf"
                    ? "bg-white font-semibold text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Eye size={16} />
                PDF View
              </button>

              <button
                onClick={() => setActiveTab("overview")}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2 text-sm transition lg:flex-none ${
                  activeTab === "overview"
                    ? "bg-white font-semibold text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <LayoutList size={16} />
                Overview
              </button>
            </div>

            {/* Header Actions (always stay on the first line) */}
            <div className="order-2 flex shrink-0 items-center gap-2 lg:order-3">
              <a
                href={CV}
                download="Muhammad_Hassaan_CV.pdf"
                className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-black transition hover:bg-gray-200 sm:px-4"
              >
                <Download size={16} />
                CV
              </a>

              <button
                onClick={handleFullscreen}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#303238] px-3 py-2 text-sm text-gray-300 transition hover:bg-[#17181D] hover:text-white"
              >
                {isFullscreen ? (
                  <Minimize2 size={16} />
                ) : (
                  <Maximize2 size={16} />
                )}

                <span className="hidden sm:inline">
                 Fullscreen
                </span>
              </button>

              <button
                onClick={closeResume}
                className="rounded-lg border border-[#303238] p-2 text-gray-400 transition hover:bg-red-500 hover:text-white"
                aria-label="Close Resume"
              >
                <X size={19} />
              </button>
            </div>
          </header>

          {/* Main Content */}
          <main className="min-h-0 flex-1 overflow-hidden bg-[#08090B] p-3 sm:p-5">
            {/* PDF View */}
            {/* PDF View */}
            {activeTab === "pdf" && (
              <div
                ref={pdfRef}
                className="h-full overflow-hidden rounded-xl border border-[#303238] bg-[#17181D]"
              >
                <iframe
                  src={CV}
                  title="My CV"
                  className="h-full w-full border-0"
                />
              </div>
            )}

            {/* Overview */}
            {activeTab === "overview" && (
              <div className="h-full overflow-y-auto rounded-xl border border-[#303238] bg-black p-4 sm:p-8">
                <div className="mx-auto max-w-4xl">
                  {/* Hero */}
                  <section>
                    <h1 className="text-3xl font-bold text-white sm:text-4xl">
                      Muhammad Hassaan
                    </h1>

                    <p className="mt-2 text-sm font-semibold text-indigo-500 sm:text-base">
                      Full Stack Engineer · MERN Architecture
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={`mailto:${email}`}
                        className="rounded-md bg-gray-800 px-3 py-1.5 text-xs text-gray-400 transition hover:text-gray-300"
                      >
                        {email}
                      </a>

                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md bg-gray-800 px-3 py-1.5 text-xs text-gray-400 transition hover:text-gray-300"
                      >
                        GitHub
                      </a>

                      {linkedin && (
                        <a
                          href={linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-gray-800 px-3 py-1.5 text-xs text-gray-400 transition hover:text-gray-300"
                        >
                          LinkedIn
                        </a>
                      )}

                      <span className="rounded-md bg-gray-800 px-3 py-1.5 text-xs text-gray-500">
                        Pakistan · Open to Remote Jobs
                      </span>
                    </div>
                  </section>

                  <hr className="my-6 border-0 border-t border-[#303238]" />

                  {/* Professional Profile */}
                  <section className="mb-8">
                    <span className="inline-block rounded-md bg-indigo-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Professional Profile
                    </span>

                    <div className="mt-3 rounded-xl border border-[#303238] bg-[#17181D] p-5">
                      <h3 className="text-base font-semibold text-white">
                        Full Stack Software Engineer
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-gray-400">
                        Specializing in the MERN stack. I build clean,
                        responsive web applications with React.js, JavaScript,
                        Node.js, Express.js, PHP and MySQL, connecting frontend
                        interfaces to backend REST APIs and CRUD workflows, with
                        ongoing practice in MongoDB.
                      </p>
                    </div>
                  </section>

                  {/* Technical Skills & Applications */}
                  <section className="mb-8">
                    <span className="inline-block rounded-md bg-indigo-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Technical Skills &amp; Applications
                    </span>

                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {skillGroups.map((group) => (
                        <div
                          key={group.title}
                          className={`rounded-xl border bg-[#17181D] p-4 ${
                            group.highlight
                              ? "border-indigo-500/60"
                              : "border-[#303238]"
                          }`}
                        >
                          <h4 className="text-sm font-semibold text-white">
                            {group.title}
                          </h4>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="rounded-md bg-[#25262C] px-2.5 py-1 text-xs text-gray-400"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Professional Experience */}
                  <section className="mb-8">
                    <span className="inline-block rounded-md bg-indigo-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Professional Experience
                    </span>

                    <div className="mt-3 rounded-xl border border-[#303238] bg-[#17181D] p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-semibold text-white">
                          Full Stack Development
                        </h4>
                        <span className="text-sm text-gray-400">6 Months</span>
                      </div>

                      <p className="mt-1 text-sm text-gray-400">
                        PNY Software &amp; Training
                      </p>

                      <span className="mt-3 inline-block rounded-md border border-indigo-500/50 bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-400">
                        Specialization: MERN Stack
                      </span>

                      <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-400">
                        <li className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"></span>
                          <span>
                            Built software applications and web projects during
                            six months of hands-on full stack development work.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"></span>
                          <span>
                            Covered the complete MERN stack content, including
                            React.js, Node.js, Express.js and MongoDB.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"></span>
                          <span>
                            Used CRUD operations across frontend and backend to
                            create, read, update and delete application data.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"></span>
                          <span>
                            Developed practical projects, including a Learning
                            Management System.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </section>

                  {/* Selected Projects */}
                  <section className="mb-8">
                    <span className="inline-block rounded-md bg-indigo-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Selected Projects
                    </span>

                    <div className="mt-3 rounded-xl border border-[#303238] bg-[#17181D] p-5">
                      <h4 className="text-base font-semibold text-white">
                        LMS | Learning Management System
                      </h4>

                      <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-400">
                        <li className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"></span>
                          <span>
                            Built a role-based school management platform with
                            separate Admin, Teacher and Student dashboards and
                            session-based authentication.
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"></span>
                          <span>
                            Developed class, subject and teacher assignment
                            management, plus an assignment workflow where
                            teachers send tasks and students submit their work.
                          </span>
                        </li>
                      </ul>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {[
                          "PHP",
                          "MySQL",
                          "HTML",
                          "CSS",
                          "JavaScript",
                          "Bootstrap",
                        ].map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[#25262C] px-2.5 py-1 text-xs text-gray-400"
                          >
                            {tech}
                          </span>
                        ))}

                        <a
                          href="https://lmssano.free.nf/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1 text-xs font-semibold text-indigo-400 underline"
                        >
                          Live Demo
                        </a>
                      </div>
                    </div>
                  </section>

                  {/* Overview Actions */}
                  <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#303238] pt-6">
                    <button
                      onClick={() => setActiveTab("pdf")}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#303238] bg-[#17181D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#25262C]"
                    >
                      <Eye size={17} />
                      Switch to PDF Preview
                    </button>

                    <a
                      href={CV}
                      download="Muhammad_Hassaan_CV.pdf"
                      className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
                    >
                      <Download size={17} />
                      Download CV
                    </a>
                  </div>
                </div>
              </div>
            )}
          </main>

          {/* Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#303238] bg-[#111216] px-5 py-4">
            {/* Email */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Mail size={17} />

              <span>Email:</span>

              <span className="font-mono text-gray-200">{email}</span>

              <button
                onClick={copyEmail}
                className="ml-1 rounded-lg border border-[#303238] p-2 transition hover:bg-[#17181D]"
                title="Copy Email"
              >
                {copied ? (
                  <Check size={16} className="text-green-400" />
                ) : (
                  <Copy size={16} />
                )}
              </button>

              {copied && (
                <span className="text-xs text-green-400">Copied!</span>
              )}
            </div>

            {/* Download Button */}
            <a
              href={CV}
              download="Muhammad_Hassaan_CV.pdf"
              className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
            >
              <Download size={17} />
              Download CV
            </a>
          </footer>
        </div>
      </dialog>
    </>
  );
};

export default ResumeViewer;
