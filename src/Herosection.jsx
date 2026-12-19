import { CgNotes } from "react-icons/cg";
import { MdArrowOutward } from "react-icons/md";
import { TiArrowDown } from "react-icons/ti";
import { ImGithub } from "react-icons/im";
import { TypeAnimation } from "react-type-animation";
import { UseGlobal } from "./AppProvider";
import CV from "./images/Muhammad_Hassaan_CV.pdf";

function HeroSection() {
  const { toggle, setToggle } = UseGlobal();

  // toggle === true  -> Light Mode
  // toggle === false -> Dark Mode (original design, unchanged)

  const sectionClasses = toggle ? "bg-white" : "bg-[#0E0F13]";

  const badgeClasses = toggle
    ? "border-gray-400 bg-gray-100 text-gray-600"
    : "border-[#303238] bg-[#17181D] text-gray-400";

  const locationClasses = toggle ? "text-black" : "text-white";

  const titleClasses = toggle ? "text-black" : "text-white";

  const descriptionClasses = toggle
    ? "text-gray-600 rounded-md  py-3"
    : "text-gray-400";

  const viewWorkClasses = toggle
    ? "bg-black text-white hover:bg-gray-800"
    : "bg-white text-black hover:bg-gray-200";

  const touchClasses = toggle
    ? "border-gray-400 bg-gray-200 text-black hover:bg-gray-300"
    : "border-[#303238] bg-[#17181D] text-white hover:bg-[#25272B]";

  const touchIconClasses = toggle ? "text-gray-600" : "";

  const resumeClasses = toggle
    ? "text-gray-600 hover:text-black"
    : "hover:text-gray-100 text-gray-400";

  const githubClasses = toggle ? "text-gray-600" : "text-white";

  const dividerClasses = toggle ? "bg-gray-300" : "bg-[#303238]";

  const labelClasses = toggle ? "text-gray-400" : "text-gray-500";

  const valueClasses = toggle ? "text-black" : "text-white";

  const cardClasses = toggle
    ? "border-gray-300 bg-white hover:border-gray-400"
    : "border-white/10 bg-[#171717] hover:border-white/20";

  const cardDividerClasses = toggle ? "border-gray-300" : "border-white/10";

  const cardFileNameClasses = toggle ? "text-gray-600" : "text-gray-400";

  const imageGradientClasses = toggle
    ? "from-white h-[15%]"
    : "from-[#171717] h-[40%]";
  const cardNameClasses = toggle ? "text-black" : "text-white";

  const cardSubTextClasses = toggle ? "text-gray-600" : "text-gray-400";

  return (
    <section className={`${sectionClasses} px-4 py-12 sm:px-6 lg:px-8 `}>
      {/* Main Parent */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 lg:flex-row lg:justify-between lg:gap-12">
        {/* Left Content */}
        <div className="w-full flex-1">
          <p
            className={`mb-4 inline-block rounded-md border px-3 py-2 text-sm ${badgeClasses}`}
          >
            Available for full-time roles and freelance work
          </p>
          <span className={`${locationClasses} mx-3`}>Pakistan, Remote</span>

          <h1
            className={`mt-6 text-3xl font-bold tracking-tight sm:text-3xl lg:text-5xl ${titleClasses}`}
          >
            Muhammad Hassaan
          </h1>

          <h1 className="text-xl font-medium tracking-tight text-indigo-400 sm:text-md lg:text-xl">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                3000,
                "Specializing in MERN Stack",
                3000,
                "React Developer",
                3000,
                "PHP & MySQL Developer",
                3000,
              ]}
              wrapper="span"
              speed={50}
              deletionSpeed={30}
              repeat={Infinity}
              className="text-indigo-500"
            />
          </h1>

          <p className={`mt-5 text-base leading-8 ${descriptionClasses}`}>
            I build responsive and functional web applications using React,
            JavaScript, PHP and MySQL. I enjoy creating clean user interfaces
            and practical web solutions.
          </p>

          {/* Buttons */}

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work">
              <button
                className={` flex items-center gap-2 rounded-lg cursor-pointer  px-3 py-2 text-sm font-semibold transition ${viewWorkClasses}`}
              >
                <span>View Selected Work</span>
                <span className="text-2xl">
                  <TiArrowDown />
                </span>
              </button>
            </a>
            <a href="#contact">
              <button
                className={`flex items-center gap-2 rounded-lg border  cursor-pointer px-3 py-2 text-sm font-semibold transition ${touchClasses}`}
              >
                <span>Get in Touch</span>
                <span className={touchIconClasses}>
                  <MdArrowOutward />
                </span>
              </button>
            </a>

            <a
              href={CV}
              download="Muhammad_Hassaan_CV.pdf"
              className={`flex  items-center  gap-10  px-4 py-3 text-sm font-semibold ${resumeClasses}`}
            >
              <div className="flex items-center gap-2">
                <CgNotes size={18} />
                <span>Resume (CV)</span>
              </div>
            </a>
            <a className="flex items-center" href="https://github.com/hassaanprogrammer33-hash?tab=repositories">

            <ImGithub
              className={`${githubClasses} text-lg hover:scale-105 cursor-pointer`}
              />
              </a>
          </div>
          <hr
            className={`mt-10 h-px md:w-180 border-0 w-full ${dividerClasses}`}
          />
          {/* Bottom Details */}
          <div className="grid grid-cols-2 gap-2 sm:gap-8 border-[#303238] pt-6">
            <div>
              <p
                className={`text-xs uppercase tracking-widest ${labelClasses}`}
              >
                Primary Stack
              </p>
              <p
                className={`mt-2 text-xs sm:text-base font-semibold ${valueClasses}`}
              >
                MERN Stack
              </p>
            </div>

            <div>
              <p
                className={`text-xs uppercase tracking-widest ${labelClasses}`}
              >
                Engineering Scope
              </p>
              <p
                className={`mt-2 font-semibold text-xs sm:text-base ${valueClasses}`}
              >
                Frontend and REST APIs
              </p>
            </div>
          </div>
        </div>

        {/* Right Content - Image */}
        <div className="w-full  max-w-[340px] mx-auto">
          <div
            className={`group relative overflow-hidden rounded-[28px] border shadow-2xl transition-all duration-500 hover:-translate-y-2 ${cardClasses}`}
          >
            {/* Browser Header */}
            <div
              className={`flex items-center justify-between border-b px-5 py-4 ${cardDividerClasses}`}
            >
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff6259]"></span>
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]"></span>
                <span className="h-3 w-3 rounded-full bg-[#28c840]"></span>
              </div>

              <span
                className={`text-xs font-medium tracking-wide font-mono ${cardFileNameClasses}`}
              >
                hassaan.webp
              </span>
            </div>

            {/* Profile Image */}
            <div className="relative h-[400px] w-full overflow-hidden bg-[#101010]">
              <img
                src="https://avatars.githubusercontent.com/u/334459367?v=4"
                alt="Profile"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Bottom Gradient */}
              <div
                className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${imageGradientClasses} via-transparent to-transparent`}
              ></div>
            </div>

            {/* Profile Details */}
            <div
              className={` flex items-end justify-between gap-3 border-t px-6 py-5 ${cardDividerClasses}`}
            >
              <div>
                <h2
                  className={`text-md font-bold font-mono ${cardNameClasses}`}
                >
                  Hassaan Sarwat
                </h2>

                <p
                  className={`mt-1 text-sm font-medium font-mono ${cardSubTextClasses}`}
                >
                  Full Stack Developer
                </p>
              </div>

              <span
                className={`pb-1 text-sm font-semibold font-mono ${cardSubTextClasses}`}
              >
                Pakistan
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
