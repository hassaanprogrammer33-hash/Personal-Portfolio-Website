import { CgNotes } from "react-icons/cg";
import { HiArrowUpRight } from "react-icons/hi2";
import { IoSunnyOutline } from "react-icons/io5";
import { CiDark } from "react-icons/ci";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { UseGlobal } from "./AppProvider";
import ResumeViewer from "./ResumeViewers";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Architecture", href: "#architecture" },
  { label: "Process", href: "#process" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isScrolled, setisScrolled] = useState(false);
  const [showNav, setshowNav] = useState(false);
  const { toggle, setToggle } = UseGlobal();

  useEffect(() => {
    const handleChange = () => {
      setisScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleChange);

    return () => {
      window.removeEventListener("scroll", handleChange);
    };
  }, []);

  const handleClick = () => {
    if (showNav === false) {
      setshowNav(true);
    } else {
      setshowNav(false);
    }
  };

  const handleToggle = () => {
    setToggle(!toggle);
  };

  // toggle === true  -> Light Mode
  // toggle === false -> Dark Mode (original design)

  // Header: exactly one background/border/text set is applied per mode,
  // so dark classes never conflict with light ones.
  const headerClasses = toggle
    ? `${
        isScrolled
          ? "border-b border-gray-200 bg-white/80 backdrop-blur-xl"
          : "border-b border-transparent bg-white"
      } text-black`
    : `${
        isScrolled
          ? "border-b border-white/10 bg-black/60 backdrop-blur-xl"
          : "border-b border-transparent bg-[#0E0F13]"
      } text-white`;

  const logoBoxClasses = toggle ? "bg-black text-white" : "bg-white text-black";

  const nameClasses = toggle ? "text-black" : "text-white";

  const designationClasses = toggle ? "text-gray-600" : "text-gray-400";

  const navListClasses = toggle
    ? "border-gray-400 bg-gray-100 text-gray-700"
    : "border-[#303238] bg-[#17181D] text-gray-300";

  const navLinkClasses = toggle
    ? "text-gray-800 hover:text-black"
    : "text-gray-400 hover:text-white";

  const themeButtonClasses = toggle
    ? "border-gray-400 bg-gray-100 text-gray-700"
    : "border-[#303238] bg-[#17181D] text-gray-300";

  const themeIconHoverClasses = toggle
    ? "cursor-pointer hover:text-black"
    : "cursor-pointer hover:text-white";

  const resumeClasses = toggle
    ? " bg-white text-black hover:bg-gray-100"
    : " bg-[#17181D] text-gray-200 hover:bg-[#25262C]";

  const touchClasses = toggle
    ? "bg-black text-white hover:bg-gray-800"
    : "bg-white text-black hover:bg-gray-200";

  const menuButtonClasses = toggle
    ? "border-gray-400 bg-gray-100 text-gray-700"
    : "border-[#303238] bg-[#17181D] text-gray-300";

  const mobileMenuClasses = toggle
    ? "bg-white text-black"
    : "bg-[#0E0F13] text-white";

  const mobileLinkClasses = toggle
    ? "text-gray-700 hover:bg-gray-100 hover:text-black"
    : "text-gray-400 hover:bg-[#1C1D23] hover:text-white";

  const mobileArrowClasses = toggle ? "text-gray-500" : "text-gray-500";

  const mobileDividerClasses = toggle ? "border-gray-300" : "border-[#303238]";

  return (
    <header
      className={`${headerClasses} px-4 sm:px-6 lg:px-8 sticky top-0 z-50`}
    >
      <div className="mx-auto max-w-7xl">
        <nav className="flex items-center justify-between gap-2 rounded-t-xl px-1 py-4 sm:gap-3 sm:px-4">
          <a href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${logoBoxClasses}`}
            >
              <span className="text-sm font-bold">MH</span>
            </div>

            <div className="flex flex-col justify-center">
              <span
                className={`text-[11px] sm:text-base font-semibold ${nameClasses}`}
              >
                Muhammad Hassaan
              </span>

              <span
                className={`text-[9px] sm:text-xs font-medium tracking-wider ${designationClasses}`}
              >
                FULL STACK ENGINEER
              </span>
            </div>
          </a>

          <ul
            className={`xl:flex hidden items-center gap-1 rounded-full border p-1.5 ${navListClasses}`}
          >
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition ${navLinkClasses}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {/* Theme Icons */}
            <button
              onClick={handleToggle}
              className={`flex items-center gap-3 rounded-lg  border px-3 py-3 ${themeButtonClasses}`}
            >
              {toggle ? (
                <CiDark size={20} className={'themeIconHoverClasses hover:rotate-12'} />
              ) : (
                <IoSunnyOutline
                  size={20}
                  className={`transition-transform duration-300 hover:rotate-45 ${themeIconHoverClasses}`}
                />
              )}
            </button>

            <div className="hidden sm:block">
              <ResumeViewer />
            </div>

            {/* Get in Touch */}
            <a
              href="#contact" 
              
              className={`md:flex hidden items-center justify-center  gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${touchClasses}`}
            >
              Get in Touch
              <HiArrowUpRight size={18} />
            </a>

            {/* Mobile Menu - Last */}
            <button
              onClick={handleClick}
              className={`flex xl:hidden rounded-lg border p-3 ${menuButtonClasses}`}
            >
              {showNav ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </nav>

        {showNav && (
          <div
            className={`rounded-b-xl xl:hidden flex flex-col px-5 py-5 sm:px-8 transition-all duration-300 ease-in-out ${mobileMenuClasses}`}
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`flex items-center justify-between rounded-lg px-3 py-4 text-sm font-medium transition ${mobileLinkClasses}`}
                  >
                    <span>{label}</span>
                    <HiArrowUpRight size={18} className={mobileArrowClasses} />
                  </a>
                </li>
              ))}
            </ul>

            <div
              className={`mt-3 flex flex-col gap-3 border-t pt-4 ${mobileDividerClasses}`}
            >
              <a
                href="/resume.pdf"
                className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition ${resumeClasses}`}
              >
                <CgNotes size={18} />
                View Resume
              </a>

              <a
                href="/contact"
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${touchClasses}`}
              >
                Get in Touch
                <HiArrowUpRight size={18} />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
