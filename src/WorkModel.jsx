import { useEffect } from "react";
import { FiBookOpen, FiX } from "react-icons/fi";
import { UseGlobal } from "./AppProvider";

const WorkModel = ({ project, onClose }) => {
  const { toggle } = UseGlobal();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className={`max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-300 bg-white p-5 shadow-2xl sm:p-8 ${
          !toggle ? "!border-white/10 !bg-[#17181D] !text-white" : ""
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#818CF8]">
              <FiBookOpen className="mr-2 inline" aria-hidden="true" />
              CASE STUDY
            </p>
            <h2
              id="case-study-title"
              className={`mt-3 text-2xl font-bold text-black sm:text-3xl ${
                !toggle ? "!text-white" : ""
              }`}
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className={`rounded-lg border border-gray-300 p-2 text-gray-600 transition-colors hover:bg-gray-100 ${
              !toggle
                ? "!border-white/20 !text-gray-300 hover:!bg-white/10"
                : ""
            }`}
          >
            <FiX size={20} aria-hidden="true" />
          </button>
        </div>

        <p
          className={`mt-5 text-sm leading-7 text-gray-600 sm:text-base ${
            !toggle ? "!text-gray-300" : ""
          }`}
        >
          {project.overview}
        </p>

        <div
          className={`mt-7 border-t border-gray-200 pt-6 ${
            !toggle ? "!border-white/10" : ""
          }`}
        >
          <h3
            className={`font-mono text-sm font-semibold tracking-wider text-black ${
              !toggle ? "!text-white" : ""
            }`}
          >
            HIGHLIGHTS
          </h3>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className={`flex items-start gap-3 text-sm leading-6 text-gray-600 ${
                  !toggle ? "!text-gray-300" : ""
                }`}
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818CF8]" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`mt-7 border-t border-gray-200 pt-6 ${
            !toggle ? "!border-white/10" : ""
          }`}
        >
          <h3
            className={`font-mono text-sm font-semibold tracking-wider text-black ${
              !toggle ? "!text-white" : ""
            }`}
          >
            TECHNOLOGIES
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className={`rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-xs text-gray-600 ${
                  !toggle
                    ? "!border-white/10 !bg-[#25262C] !text-gray-300"
                    : ""
                }`}
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkModel;
