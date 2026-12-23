import { useState } from "react";
import { FiBookOpen } from "react-icons/fi";
import { GoArrowUpRight } from "react-icons/go";
import { AiFillGithub } from "react-icons/ai";
import { LuGithub } from "react-icons/lu";
import { UseGlobal } from "./AppProvider";
import WorkModel from "./WorkModel";


const lmsCaseStudy = {
  title: "School Management System (LMS)",
  overview: (
    <>
      <span>
        I built this PHP and MySQL application to bring day-to-day school
        learning activities into one organized platform.
      </span>
      <br />
      <br />
      <span>
        The problem was that class information, assignments, and student
        submissions can be difficult to coordinate across disconnected tools. I
        addressed this by creating separate teacher and student panels: teachers
        can manage classes, send assignments, and review submissions, while
        students can access activities and submit their work.
      </span>
      <br />
      <br />
      <span>
        I implemented the application workflows in PHP and used MySQL to
        organize school and assignment data. Session-based access and
        role-specific dashboards keep each workflow clear, with HTML, CSS,
        JavaScript, and Bootstrap supporting the interface.
      </span>
    </>
  ),
  highlights: [
    "Separate teacher and student experiences for their respective tasks.",
    "Class, subject, and teacher assignment management.",
    "An assignment workflow connecting teacher tasks with student submissions.",
  ],
  technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
};

// const githubClasses = toggle ? "text-gray-600" : "text-white";

const Work = () => {
  const { toggle } = UseGlobal();
  const [isLmsCaseStudyOpen, setIsLmsCaseStudyOpen] = useState(false);

  // toggle === true  -> Light Mode (default classes written directly in JSX)
  // toggle === false -> Dark Mode (added with !toggle; "!" makes the dark
  //                     class win over the light class for the same property)

  return (
    <section
      className={`w-full border-t border-gray-300 bg-white pb-32 ${
        !toggle ? "!border-[#252525] !bg-black" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 pt-32 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          {/* Left Content */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#818CF8]"></span>
              <span
                className={`font-mono text-sm font-bold tracking-wide text-black ${
                  !toggle ? "!text-gray-400" : ""
                }`}
              >
                SELECTED WORK
              </span>
            </div>

            <h2
              className={`text-3xl font-bold tracking-tight text-black sm:text-4xl ${
                !toggle ? "!text-white" : ""
              }`}
            >
              Featured Projects
            </h2>

            <p
              className={`mt-3  px-4 py-3 text-base text-gray-600 sm:text-lg ${
                !toggle
                  ? "!rounded-none !border-0 !bg-transparent !p-0 !text-gray-400"
                  : ""
              }`}
            >
              A collection of real-world web apps, business systems, and tools I
              have built.
            </p>
          </div>

          {/* Right Badge */}
          <div
            className={`w-fit rounded-lg border border-gray-400 bg-gray-100 px-4 py-2 font-mono text-sm text-gray-600 ${
              !toggle ? "!border-[#292929] !bg-[#111111] !text-gray-400" : ""
            }`}
          >
            Production & Client Work
          </div>
        </div>

        <div
          className={`mt-8 border-b border-gray-300 ${
            !toggle ? "!border-[#292929]" : ""
          }`}
        ></div>
      </div>

      {/* LMS PROJECT */}

      <div
        className={`group mx-auto w-[95%] overflow-hidden rounded-2xl border border-gray-400 bg-white shadow-2xl transition-all duration-500 hover:border-gray-500 lg:w-[80%] ${
          !toggle ? "!border-white/10 !bg-[#17181D] hover:!border-white/20" : ""
        }`}
      >
        {/* Project Header */}
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md border border-gray-500 bg-gray-200 px-3 py-1 font-mono text-xs text-black ${
                !toggle ? "!bg-[#25262C]/10 !text-white" : ""
              }`}
            >
              PHP WEB APPLICATION
            </span>

            <span className="rounded-md px-3 py-1 font-mono text-xs text-gray-400">
              SCHOOL MANAGEMENT SYSTEM
            </span>
          </div>

          <h2
            className={`mt-5 text-xl font-bold text-black sm:text-2xl ${
              !toggle ? "!text-white" : ""
            }`}
          >
            School Management System (LMS)
          </h2>

          <p
            className={`mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base ${
              !toggle ? "!text-gray-400" : ""
            }`}
          >
            A complete school management system featuring separate Teacher and
            Student panels, designed to manage classes, assignments,
            submissions, and academic activities through a centralized platform.
          </p>
        </div>

        {/* Teacher & Student Panels */}
        <div className="grid grid-cols-1 gap-3 px-3 min-[480px]:grid-cols-2 sm:gap-5 sm:px-6">
          {/* Teacher Panel */}
          <div
            className={`min-w-0 overflow-hidden rounded-xl border border-gray-300 bg-gray-50 ${
              !toggle ? "!border-white/10 !bg-[#101116]" : ""
            }`}
          >
            <div
              className={`border-b border-gray-300 px-2 py-3 text-center sm:px-4 ${
                !toggle ? "!border-white/10" : ""
              }`}
            >
              <h3
                className={`text-sm font-semibold text-black sm:text-lg ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                Teacher Panel
              </h3>
              <p
                className={`mt-1 text-[10px] text-gray-600 sm:text-xs ${
                  !toggle ? "!text-gray-500" : ""
                }`}
              >
                Manage classroom activities
              </p>
            </div>

            <a
              href="https://lmssano.free.nf/teacher-pannel.php"
              target="_blank"
              rel="noreferrer"
              className="block overflow-hidden"
            >
              <div className="h-[180px] overflow-hidden sm:h-[300px] lg:h-[380px]">
                <img
                  src="https://cdn.dribbble.com/userupload/47620519/file/6ff6fcdde30ff50c5cd9fd75c3eaf08b.png"
                  alt="LMS Teacher Dashboard Preview"
                  className="block h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </a>

            <div className="p-3 sm:p-4">
              <h4
                className={`text-xs font-semibold text-black sm:text-base ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                Teacher Dashboard
              </h4>

              <p
                className={`mt-2 text-[11px] leading-5 text-gray-600 sm:text-sm sm:leading-6 ${
                  !toggle ? "!text-gray-400" : ""
                }`}
              >
                A dedicated dashboard that allows teachers to manage assigned
                classes, create assignments, send tasks, and review student
                submissions.
              </p>

              <a
                href="https://lmssano.free.nf/teacher-pannel.php"
                target="_blank"
                rel="noreferrer"
                className={`mt-3 inline-flex items-center gap-2 rounded-lg border border-gray-400 bg-gray-100 px-3 py-2 text-[11px] font-semibold text-black transition-all duration-300 hover:bg-gray-200 sm:px-4 sm:text-sm ${
                  !toggle
                    ? "!border-white/20 !bg-[#252525] !text-white hover:!border-white/40 hover:!bg-[#303030]"
                    : ""
                }`}
              >
                Open Teacher Panel{" "}
                <GoArrowUpRight
                  size={15}
                  className={`rounded-md bg-gray-200 p-0.5 text-gray-600 ${
                    !toggle
                      ? "!rounded-none !bg-transparent !p-0 !text-inherit"
                      : ""
                  }`}
                />
              </a>
            </div>
          </div>

          {/* Student Panel */}
          <div
            className={`min-w-0 overflow-hidden rounded-xl border border-gray-300 bg-gray-50 ${
              !toggle ? "!border-white/10 !bg-[#101116]" : ""
            }`}
          >
            <div
              className={`border-b border-gray-300 px-2 py-3 text-center sm:px-4 ${
                !toggle ? "!border-white/10" : ""
              }`}
            >
              <h3
                className={`text-sm font-semibold text-black sm:text-lg ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                Student Panel
              </h3>
              <p
                className={`mt-1 text-[10px] text-gray-600 sm:text-xs ${
                  !toggle ? "!text-gray-500" : ""
                }`}
              >
                Access learning activities
              </p>
            </div>

            <a
              href="https://lmssano.free.nf/student-second.php"
              target="_blank"
              rel="noreferrer"
              className="block overflow-hidden"
            >
              <div className="h-[180px] overflow-hidden sm:h-[300px] lg:h-[380px]">
                <img
                  src="https://multipurposethemes.com/wp-content/uploads/2024/11/EduAdmin-Templates-4.jpg"
                  alt="LMS Student Dashboard Preview"
                  className="block h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </a>

            <div className="p-3 sm:p-4">
              <h4
                className={`text-xs font-semibold text-black sm:text-base ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                Student Dashboard
              </h4>

              <p
                className={`mt-2 text-[11px] leading-5 text-gray-600 sm:text-sm sm:leading-6 ${
                  !toggle ? "!text-gray-400" : ""
                }`}
              >
                A student-focused dashboard where users can access assignments,
                submit their work, and track their academic activities.
              </p>

              <a
                href="https://lmssano.free.nf/student-second.php"
                target="_blank"
                rel="noreferrer"
                className={`mt-3 inline-flex items-center gap-2 rounded-lg border border-gray-400 bg-gray-100 px-3 py-2 text-[11px] font-semibold text-black transition-all duration-300 hover:bg-gray-200 sm:px-4 sm:text-sm ${
                  !toggle
                    ? "!border-white/20 !bg-[#252525] !text-white hover:!border-white/40 hover:!bg-[#303030]"
                    : ""
                }`}
              >
                Open Student Panel{" "}
                <GoArrowUpRight
                  size={15}
                  className={`rounded-md bg-gray-200 p-0.5 text-gray-600 ${
                    !toggle
                      ? "!rounded-none !bg-transparent !p-0 !text-inherit"
                      : ""
                  }`}
                />
              </a>
            </div>
          </div>
        </div>

        {/* LMS Project Details */}
        <div id="lms-overview" className="p-4 sm:p-6">
          <div
            className={`mt-5 border-t border-gray-300 pt-5 ${
              !toggle ? "!border-white/10" : ""
            }`}
          >
            <p
              className={`font-mono text-xs tracking-wider text-indigo-500 
               `}
            >
              Full-Stack Architecture
            </p>

            <h3
              className={`mt-3 text-lg font-bold text-black sm:text-2xl ${
                !toggle ? "!text-white" : ""
              }`}
            >
              LMS — Learning Management System
            </h3>

            <p
              className={`mt-3 max-w-3xl text-sm leading-7 text-gray-600 ${
                !toggle ? "!text-gray-400" : ""
              }`}
            >
              Developed a role-based school management platform with separate
              dashboards for administrators, teachers, and students to simplify
              academic management and communication.
            </p>

            {/* Project Highlights */}
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <span
                  className={`mt-1 text-sm font-bold text-black ${
                    !toggle ? "!text-white" : ""
                  }`}
                >
                  01.
                </span>
                <div>
                  <h4
                    className={`text-sm font-semibold text-black ${
                      !toggle ? "!text-white" : ""
                    }`}
                  >
                    Role-Based Management
                  </h4>
                  <p
                    className={`mt-1 text-xs leading-6 text-gray-600 sm:text-sm ${
                      !toggle ? "!text-gray-400" : ""
                    }`}
                  >
                    Implemented separate Admin, Teacher, and Student access with
                    session-based authentication and role-specific dashboards.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className={`mt-1 text-sm font-bold text-black ${
                    !toggle ? "!text-white" : ""
                  }`}
                >
                  02.
                </span>
                <div>
                  <h4
                    className={`text-sm font-semibold text-black ${
                      !toggle ? "!text-white" : ""
                    }`}
                  >
                    Academic Organization
                  </h4>
                  <p
                    className={`mt-1 text-xs leading-6 text-gray-600 sm:text-sm ${
                      !toggle ? "!text-gray-400" : ""
                    }`}
                  >
                    Developed class, subject, and teacher assignment management
                    to organize academic activities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className={`mt-1 text-sm font-bold text-black ${
                    !toggle ? "!text-white" : ""
                  }`}
                >
                  03.
                </span>
                <div>
                  <h4
                    className={`text-sm font-semibold text-black ${
                      !toggle ? "!text-white" : ""
                    }`}
                  >
                    Assignment Workflow
                  </h4>
                  <p
                    className={`mt-1 text-xs leading-6 text-gray-600 sm:text-sm ${
                      !toggle ? "!text-gray-400" : ""
                    }`}
                  >
                    Created an assignment workflow allowing teachers to send
                    tasks and students to submit their work for review.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Technologies */}
          <div
            className={`mt-6 border-t border-gray-300 pt-5 ${
              !toggle ? "!border-white/10" : ""
            }`}
          >
            <p
              className={`font-mono text-xs tracking-wider text-gray-600 ${
                !toggle ? "!text-gray-500" : ""
              }`}
            >
              TECHNOLOGIES USED
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"].map(
                (tech) => (
                  <span
                    key={tech}
                    className={`rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-xs text-gray-600 transition-colors hover:border-gray-400 ${
                      !toggle
                        ? "!border-white/10 !bg-[#17181d] !text-gray-300 hover:!border-white/30"
                        : ""
                    }`}
                  >
                    {tech}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Project Actions */}
          <div
            className={`mt-6 flex justify-between flex-wrap items-center gap-3 border-t border-gray-300 pt-5 ${
              !toggle ? "!border-white/10" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setIsLmsCaseStudyOpen(true)}
              className={`inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-gray-800 sm:text-sm ${
                !toggle ? "!bg-white !text-black hover:!bg-gray-200" : ""
              }`}
            >
              <FiBookOpen size={16} aria-hidden="true" />
              Case Study
            </button>

            <WorkModel
              project={isLmsCaseStudyOpen ? lmsCaseStudy : null}
              onClose={() => setIsLmsCaseStudyOpen(false)}
            />
            <div className="flex items-center gap-3">
              <a
                href="https://lmssano.free.nf/"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-lg border border-gray-400 bg-gray-100 px-4 py-2.5 text-xs font-semibold text-black transition-all duration-300 hover:bg-gray-200 sm:text-sm ${
                  !toggle
                    ? "!border-white/20 !bg-[#17181D] !text-white hover:!bg-[#25262C]"
                    : ""
                }`}
              >
                Live Demo{" "}
                <GoArrowUpRight
                  size={16}
                  className={`rounded-md bg-gray-200 p-0.5 text-gray-600 ${
                    !toggle
                      ? "!rounded-none !bg-transparent !p-0 !text-inherit"
                      : ""
                  }`}
                />
              </a>
            <div className="flex items-center gap-3">
                <a href="https://github.com/hassaanprogrammer33-hash/Personal-Portfolio-Website">
                  <div
                    className={`h-10 w-10 flex items-center text-xl text-center rounded-md text-gray-600 bg-gray-100 border hover:scale-95 border-gray-400 ${
                      !toggle
                        ? "!text-white !bg-[#252525] !border-white/10"
                        : ""
                    }`}
                  >
                    <LuGithub className="text-center mx-auto" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row: Two Featured Projects */}
      <div className="mx-auto mt-10 grid w-[95%] grid-cols-1 gap-8 lg:w-[80%] min-[941px]:grid-cols-2">
        {/* PROJECT 1: MULTI CONTROLLED INPUTS */}
        <div
          className={`group overflow-hidden rounded-2xl border border-gray-400 bg-white shadow-2xl transition-all duration-500 hover:border-gray-500 ${
            !toggle
              ? "!border-white/10 !bg-[#17181D] hover:!border-white/20"
              : ""
          }`}
        >
          {/* Project Header */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border-b border-gray-300 px-4 py-3 sm:px-5 ${
              !toggle ? "!border-white/10" : ""
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md border border-gray-500 bg-gray-200 px-2.5 py-1 font-mono text-[11px] text-black ${
                  !toggle ? "!bg-transparent !text-white" : ""
                }`}
              >
                REACT APPLICATION
              </span>
              <span className="font-mono text-xs text-gray-400">
                STUDENT MANAGEMENT TOOL
              </span>
            </div>

            <span className="font-mono text-xs text-gray-400">
              Muhammad Hassaan
            </span>
          </div>

          {/* Live Preview */}
          <div
            className={`border-b border-gray-300 ${
              !toggle ? "!border-white/10" : ""
            }`}
          >
            <iframe
              src="https://multi-controlled-inputs.vercel.app/"
              title="Multi Controlled Inputs Project"
              loading="lazy"
              allow="clipboard-write"
              className="block h-[380px] w-full border-0 bg-white sm:h-[430px]"
            />
          </div>

          {/* Project Details */}
          <div className="flex flex-col p-5 sm:p-6">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8]">
              REACT FORM ARCHITECTURE
            </span>

            <h3
              className={`mt-2 text-2xl font-bold leading-tight text-black ${
                !toggle ? "!text-white" : ""
              }`}
            >
              Multi Controlled Inputs
            </h3>

            {/* Description */}
            <p
              className={`mt-4 text-sm leading-7 text-gray-600 ${
                !toggle ? "!text-gray-400" : ""
              }`}
            >
              A dynamic React-based student profile management application
              featuring controlled form inputs, state management, and
              interactive profile creation with a responsive interface.
            </p>

            <div
              className={`mt-6 border-t border-gray-300 ${
                !toggle ? "!border-white/10" : ""
              }`}
            ></div>

            {/* Highlights */}
            <div className="mt-6">
              <h4
                className={`mb-4 font-mono text-sm font-semibold tracking-wider text-black ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                HIGHLIGHTS
              </h4>

              <ul
                className={`space-y-3 text-sm leading-7 text-gray-600 ${
                  !toggle ? "!text-gray-400" : ""
                }`}
              >
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Managed
                    </strong>{" "}
                    multiple controlled form fields including name, email, age,
                    class, and date of birth using React state.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Created
                    </strong>{" "}
                    student profiles dynamically and displayed submitted
                    information in structured profile cards.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Implemented
                    </strong>{" "}
                    profile editing, deletion, and form reset functionality for
                    interactive data management.
                  </span>
                </li>
              </ul>
            </div>

            {/* Technologies */}
            <div
              className={`mt-8 border-t border-gray-300 pt-6 ${
                !toggle ? "!border-white/10" : ""
              }`}
            >
              <h4
                className={`mb-4 font-mono text-sm font-semibold tracking-wider text-gray-600 ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                TECHNOLOGIES USED
              </h4>

              <div className="flex flex-wrap gap-2">
                {["React.js", "JavaScript", "Tailwind CSS"].map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-xs text-gray-600 transition-colors hover:border-gray-400 ${
                      !toggle
                        ? "!border-white/10 !bg-[#17181d] !text-gray-300 hover:!border-white/30"
                        : ""
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex justify-between flex-wrap items-center gap-3">
              <a
                href="#"
                className={`inline-flex items-center gap-2 rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-gray-800 ${
                  !toggle ? "!bg-white !text-black hover:!bg-gray-200" : ""
                }`}
              >
                <FiBookOpen size={17} />
                Case Study
              </a>

              <div className="flex items-center gap-3">
                <a href="https://github.com/hassaanprogrammer33-hash/Multi-Controlled-Inputs">
                  <div
                    className={`h-10 w-10 flex items-center text-xl text-center rounded-md text-gray-600 bg-gray-100 border hover:scale-95 border-gray-400 ${
                      !toggle
                        ? "!text-white !bg-[#252525] !border-white/10"
                        : ""
                    }`}
                  >
                    <LuGithub className="text-center mx-auto" />
                  </div>
                </a>

                <a
                  href="https://multi-controlled-inputs.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg border border-gray-400 bg-gray-100 px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-gray-200 ${
                    !toggle
                      ? "!border-white/20 !bg-[#252525] !text-white hover:!border-white/40 hover:!bg-[#252525]"
                      : ""
                  }`}
                >
                  Live Demo
                  <GoArrowUpRight
                    size={18}
                    className={`rounded-md bg-gray-200 p-0.5 text-gray-600 ${
                      !toggle
                        ? "!rounded-none !bg-transparent !p-0 !text-inherit"
                        : ""
                    }`}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* PROJECT 2: REACT TODO LIST */}
        <div
          className={`group overflow-hidden rounded-2xl border border-gray-400 bg-white shadow-2xl transition-all duration-500 hover:border-gray-500 ${
            !toggle
              ? "!border-white/10 !bg-[#17181D] hover:!border-white/20"
              : ""
          }`}
        >
          {/* Project Header */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border-b border-gray-300 px-4 py-3 sm:px-5 ${
              !toggle ? "!border-white/10" : ""
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md border border-gray-500 bg-gray-200 px-2.5 py-1 font-mono text-[11px] text-black ${
                  !toggle ? "!bg-transparent !text-white" : ""
                }`}
              >
                REACT APPLICATION
              </span>
              <span className="font-mono text-xs text-gray-400">
                TASK MANAGEMENT TOOL
              </span>
            </div>

            <span className="font-mono text-xs text-gray-400">
              Muhammad Hassaan
            </span>
          </div>

          {/* Live Preview */}
          <div
            className={`border-b border-gray-300 ${
              !toggle ? "!border-white/10" : ""
            }`}
          >
            <iframe
              src="https://react-todo-list-lake-sigma.vercel.app/"
              title="React Todo List Project"
              loading="lazy"
              className="block h-[380px] w-full border-0 bg-white sm:h-[430px]"
            />
          </div>

          {/* Project Details */}
          <div className="flex flex-col p-5 sm:p-6">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8]">
              REACT COMPONENT ARCHITECTURE
            </span>

            <h3
              className={`mt-2 text-2xl font-bold leading-tight text-black ${
                !toggle ? "!text-white" : ""
              }`}
            >
              React Todo List
            </h3>

            {/* Description */}
            <p
              className={`mt-4 text-sm leading-7 text-gray-600 ${
                !toggle ? "!text-gray-400" : ""
              }`}
            >
              A React-based task management application designed to organize
              daily activities through an interactive interface and
              component-based architecture.
            </p>

            <div
              className={`mt-6 border-t border-gray-300 ${
                !toggle ? "!border-white/10" : ""
              }`}
            ></div>

            {/* Highlights */}
            <div className="mt-6">
              <h4
                className={`mb-4 font-mono text-sm font-semibold tracking-wider text-black ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                HIGHLIGHTS
              </h4>

              <ul
                className={`space-y-3 text-sm leading-7 text-gray-600 ${
                  !toggle ? "!text-gray-400" : ""
                }`}
              >
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Organized
                    </strong>{" "}
                    daily tasks through a structured and interactive task
                    management interface.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Developed
                    </strong>{" "}
                    reusable React components to maintain a modular and
                    maintainable application structure.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Built
                    </strong>{" "}
                    an interactive task interface focused on a simple and
                    user-friendly experience.
                  </span>
                </li>
              </ul>
            </div>

            {/* Technologies */}
            <div
              className={`mt-8 border-t border-gray-300 pt-6 ${
                !toggle ? "!border-white/10" : ""
              }`}
            >
              <h4
                className={`mb-4 font-mono text-sm font-semibold tracking-wider text-gray-600 ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                TECHNOLOGIES USED
              </h4>

              <div className="flex flex-wrap gap-2">
                {["React.js", "JavaScript", "Tailwind CSS"].map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-xs text-gray-600 transition-colors hover:border-gray-400 ${
                      !toggle
                        ? "!border-white/10 !bg-[#17181d] !text-gray-300 hover:!border-white/30"
                        : ""
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex justify-between flex-wrap items-center gap-3">
              <a
                href="#"
                className={`inline-flex items-center gap-2 rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-gray-800 ${
                  !toggle ? "!bg-white !text-black hover:!bg-gray-200" : ""
                }`}
              >
                <FiBookOpen size={17} />
                Case Study
              </a>

              <div className="flex items-center gap-3">
                <a href="https://github.com/hassaanprogrammer33-hash/React-Inputs-CRUD">
                  <div
                    className={`h-10 w-10 flex items-center text-xl text-center rounded-md text-gray-600 bg-gray-100 border hover:scale-95 border-gray-400 ${
                      !toggle
                        ? "!text-white !bg-[#252525] !border-white/10"
                        : ""
                    }`}
                  >
                    <LuGithub className="text-center mx-auto" />
                  </div>
                </a>

                <a
                  href="https://react-todo-list-lake-sigma.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg border border-gray-400 bg-gray-100 px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-gray-200 ${
                    !toggle
                      ? "!border-white/20 !bg-[#252525] !text-white hover:!border-white/40 hover:!bg-[#252525]"
                      : ""
                  }`}
                >
                  Live Demo
                  <GoArrowUpRight
                    size={18}
                    className={`rounded-md bg-gray-200 p-0.5 text-gray-600 ${
                      !toggle
                        ? "!rounded-none !bg-transparent !p-0 !text-inherit"
                        : ""
                    }`}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COLOR GENERATOR PROJECT */}
      <div
        className={`group mx-auto mt-10 w-[95%] overflow-hidden
             rounded-2xl border border-gray-400
             bg-white shadow-2xl
             transition-all duration-500
             hover:border-gray-500
             lg:w-[80%] ${
               !toggle
                 ? "!border-white/10 !bg-[#17181D] hover:!border-white/20"
                 : ""
             }`}
      >
        {/* Project Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-b border-gray-300 px-5 py-3 sm:px-7 ${
            !toggle ? "!border-white/10" : ""
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md border border-gray-500 bg-gray-200 px-3 py-1 font-mono text-xs text-black ${
                !toggle ? "!bg-[#25262C]/10 !text-white" : ""
              }`}
            >
              REACT WEB APPLICATION
            </span>

            <span className="rounded-md px-3 py-1 font-mono text-xs text-gray-400">
              CREATIVE TOOL
            </span>
          </div>

          <span className="font-mono text-sm text-gray-400">
            Muhammad Hassaan
          </span>
        </div>

        {/* Main Content */}
        <div className="flex flex-col min-[901px]:flex-row min-[901px]:items-stretch">
          {/* Left Side: Live Project */}
          <div className="w-full min-[951px]:w-[50%] min-[951px]:shrink-0">
            <iframe
              src="https://color-generator-sable-theta.vercel.app/"
              title="Live Color Generator Project"
              loading="lazy"
              allow="clipboard-write"
              className="block h-[500px] w-full border-0 bg-white
                   sm:h-[700px]
                   min-[951px]:h-[850px]"
            />
          </div>

          {/* Right Side: Project Information */}
          <div
            className={`flex w-full flex-col border-t border-gray-300 p-5 sm:p-7
                    min-[901px]:w-[55%] min-[901px]:border-l
                    min-[901px]:border-t-0 lg:p-8 ${
                      !toggle ? "!border-white/10" : ""
                    }`}
          >
            {/* Architecture & Title */}
            <div>
              <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8]">
                REACT ARCHITECTURE
              </span>

              <h3
                className={`mt-2 text-3xl font-bold leading-tight text-black sm:text-4xl ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                Interactive Color Generator
              </h3>
            </div>

            {/* Description */}
            <p
              className={`mt-5 text-sm leading-7 text-gray-600 ${
                !toggle ? "!text-gray-400" : ""
              }`}
            >
              An interactive React-based color generation tool that allows users
              to search for colors by name, discover different shades, and
              explore a variety of color variations through a simple and
              responsive interface.
            </p>

            {/* Divider */}
            <div
              className={`mt-6 border-t border-gray-300 ${
                !toggle ? "!border-white/10" : ""
              }`}
            ></div>

            {/* Highlights */}
            <div
              className={`mt-6 text-gray-600 ${
                !toggle ? "!text-gray-400" : ""
              }`}
            >
              <h4
                className={`mb-5 font-mono text-sm font-semibold tracking-wider text-black ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                HIGHLIGHTS
              </h4>

              <ul className="space-y-4 text-sm leading-7">
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Generated
                    </strong>{" "}
                    dynamic color palettes by entering color names, helping
                    users quickly discover their desired colors.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Explored
                    </strong>{" "}
                    multiple shades and variations of selected colors, providing
                    more flexibility when choosing color combinations.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Implemented
                    </strong>{" "}
                    instant HEX color code copying, making it easier to reuse
                    selected colors in other projects.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]"></span>
                  <span>
                    <strong
                      className={`text-black ${
                        !toggle ? "!text-gray-200" : ""
                      }`}
                    >
                      Designed
                    </strong>{" "}
                    a responsive and interactive interface to provide a smooth
                    color discovery experience across screen sizes.
                  </span>
                </li>
              </ul>
            </div>

            {/* Technologies */}
            <div
              className={`mt-8 border-t border-gray-300 pt-6 ${
                !toggle ? "!border-white/10" : ""
              }`}
            >
              <h4
                className={`mb-4 font-mono text-sm font-semibold tracking-wider text-gray-600 ${
                  !toggle ? "!text-white" : ""
                }`}
              >
                TECHNOLOGIES USED
              </h4>

              <div className="flex flex-wrap gap-2">
                {["React.js", "Tailwind CSS", "JavaScript", "Values.js"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-xs text-gray-600 transition-colors hover:border-gray-400 ${
                        !toggle
                          ? "!border-white/10 !bg-[#17181d] !text-gray-300 hover:!border-white/30"
                          : ""
                      }`}
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>

              {/* Project Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {/* Case Study */}
                <a
                  href="#"
                  className={`inline-flex items-center gap-2 rounded-lg
                       bg-black px-5 py-3 text-sm font-semibold
                       text-white transition-all duration-300
                       hover:bg-gray-800 ${
                         !toggle
                           ? "!bg-white !text-black hover:!bg-gray-200"
                           : ""
                       }`}
                >
                  <FiBookOpen size={17} />
                  Case Study
                </a>

                {/* Live Demo */}
                <a
                  href="https://color-generator-sable-theta.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg
                       border border-gray-400 bg-gray-100
                       px-5 py-3 text-sm font-semibold
                       text-black transition-all duration-300
                       hover:bg-gray-200 ${
                         !toggle
                           ? "!border-white/20 !bg-[#252525] !text-white hover:!border-white/40 hover:!bg-[#252525]"
                           : ""
                       }`}
                >
                  Live Demo
                  <GoArrowUpRight
                    size={18}
                    className={`rounded-md bg-gray-200 p-0.5 text-gray-600 ${
                      !toggle
                        ? "!rounded-none !bg-transparent !p-0 !text-inherit"
                        : ""
                    }`}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
