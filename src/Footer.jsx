
import React from "react";
import { Mail, FileText, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { UseGlobal } from "./AppProvider";

import CV from "./images/Muhammad_Hassaan_CV.pdf";

const Footer = () => {
  const { toggle } = UseGlobal();

  return (
    <footer
      className={`${
        toggle
          ? "bg-[#F7F7F5] text-black border-t border-gray-200"
          : "bg-[#0E0F13] text-white border-t border-white/10"
      } px-6 py-8`}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">

        {/* Logo & Name */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold">
            MH
          </div>

          <div>
            <h3 className="font-bold text-lg">Muhammad Hassaan</h3>

            <p
              className={`text-sm font-mono ${
                toggle ? "text-gray-600" : "text-gray-400"
              }`}
            >
              Full Stack Developer · MERN Stack
            </p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/hassaanprogrammer33-hash"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={`w-11 h-11 flex items-center justify-center rounded-xl transition ${
              toggle
                ? "bg-white border border-gray-200 text-gray-600 hover:text-indigo-500 hover:border-indigo-500"
                : "bg-[#17181D] border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-400"
            }`}
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/muhammad-hassaan2026/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className={`w-11 h-11 flex items-center justify-center rounded-xl transition ${
              toggle
                ? "bg-white border border-gray-200 text-gray-600 hover:text-indigo-500 hover:border-indigo-500"
                : "bg-[#17181D] border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-400"
            }`}
          >
            <FaLinkedin size={20} />
          </a>

          <a
            href="mailto:hassaanprogrammer33@gmail.com"
            aria-label="Email"
            className={`w-11 h-11 flex items-center justify-center rounded-xl transition ${
              toggle
                ? "bg-white border border-gray-200 text-gray-600 hover:text-indigo-500 hover:border-indigo-500"
                : "bg-[#17181D] border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-400"
            }`}
          >
            <Mail size={20} />
          </a>

          <a
            href={CV}
            download="Muhammad_Hassaan_CV.pdf"
            aria-label="Download CV"
            className={`flex items-center gap-2 h-11 px-4 rounded-xl transition ${
              toggle
                ? "bg-white border border-gray-200 text-gray-600 hover:text-indigo-500 hover:border-indigo-500"
                : "bg-[#17181D] border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-400"
            }`}
          >
            <FileText size={18} />
            <span className="text-sm font-semibold">CV</span>
          </a>
        </div>

        {/* Copyright & Date */}
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <p
            className={`text-xs ${
              toggle ? "text-gray-600" : "text-gray-500"
            }`}
          >
            © {new Date().getFullYear()} Muhammad Hassaan
            <span className="mx-2">|</span>
            {new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Back To Top Button */}
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Back to top"
          className={`z-50 w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 ${
            toggle
              ? "bg-white border border-gray-200 text-gray-600 hover:bg-black hover:text-white"
              : "bg-[#17181D] border border-white/10 text-emerald-400 hover:bg-emerald-500 hover:text-black"
          }`}
        >
          <ArrowUp size={22} />
        </button>

        {/* WhatsApp Floating Button */}
        <div className="fixed bottom-3 right-3 z-50 flex items-center gap-2 sm:bottom-6 sm:right-6 sm:gap-3">

          {/* Project Let's Talk */}
          <a
            href="https://wa.me/923488509977?text=Hi%2C%20I%20am%20interested%20in%20discussing%20a%20project."
            target="_blank"
            rel="noreferrer"
            className={`border px-3 py-2 text-xs font-semibold rounded-full shadow-lg transition-all duration-300 sm:px-4 sm:py-3 sm:text-sm ${
              toggle
                ? "border-gray-300 text-gray-800 bg-white/90 hover:border-green-500 hover:text-green-600"
                : "border-white/20 text-white bg-[#303238]/80 hover:border-emerald-400 hover:text-emerald-400"
            }`}
          >
            Have a Project?{" "}
            <span className="text-[#25D366] font-semibold">
              Let's Talk
            </span>
          </a>

          {/* WhatsApp Icon */}
          <a
            href="https://wa.me/923488509977"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="
              h-12 w-12 sm:h-14 sm:w-14
              rounded-full
              bg-[#25D366]
              text-white
              flex items-center
              justify-center
              shadow-[0_4px_20px_rgba(37,211,102,0.4)]
              hover:bg-[#1ebe5d]
              hover:scale-110
              active:scale-95
              transition-all duration-300
            "
          >
            <FaWhatsapp size={26} className="sm:h-8 sm:w-8" />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
