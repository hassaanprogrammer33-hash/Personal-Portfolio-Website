import { IoIosCode } from "react-icons/io";
import { technologies } from "./techData";
import { UseGlobal } from "./AppProvider";

const Technologies = () => {
  const { toggle } = UseGlobal();

  // toggle === true  -> Light Mode
  // toggle === false -> Dark Mode (original design, unchanged)

  const sectionClasses = toggle
    ? "border-gray-300 bg-[#F7F7F5]"
    : "border-[#292a32] bg-[#0E0F13]";

  const headingClasses = toggle ? "text-gray-400" : "text-gray-400";

  const leftFadeClasses = toggle ? "from-[#F7F7F5]" : "from-[#0E0F13]";

  const rightFadeClasses = toggle ? "from-[#F7F7F5]" : "from-[#0E0F13]";

  const cardClasses = toggle
    ? "border-gray-400 bg-white text-black hover:border-gray-500 hover:bg-gray-50"
    : "border-white/20 bg-[#17181D] text-white hover:border-white/50 hover:bg-[#202127]";

  const iconBoxClasses = toggle
    ? "bg-[#F7F7F5] border-gray-400"
    : "bg-[#292a32] border-gray-400";

  const nameClasses = toggle ? "text-black" : "text-white";

  const descriptionClasses = toggle ? "text-gray-600" : "text-gray-400";

  return (
    <section className={`w-full  border-t pb-5 ${sectionClasses}`}>
      <div className="flex items-center gap-3 mx-auto max-w-7xl px-4  sm:px-6 lg:px-8 pt-3">
        <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]"></span>

        <h2
          className={`font-mono text-sm font-semibold ${headingClasses} `}
        >
          CORE TECHNOLOGIES & ENVIRONMENTS
        </h2>
      </div>
      <div className="relative w-full overflow-hidden ">
        {/* Left fade gradient */}
        <div
          className={` absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r ${leftFadeClasses} to-transparent sm:w-24`}
        ></div>

        {/* Right fade gradient */}
        <div
          className={`absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l ${rightFadeClasses} to-transparent sm:w-24`}
        ></div>
        <div className="flex gap-3 items-center w-max animate-marquee">
          {technologies.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`mt-6 flex h-14 w-48 shrink-0 flex-nowrap items-center gap-2 rounded-lg border px-5 transition duration-300 ${cardClasses}`}
              >
                <div className={`border p-1 rounded-md ${iconBoxClasses}`}>
                  <Icon className="text-sm text-gray-400" />
                </div>

                <div className="flex flex-col">
                  <span
                    className={`whitespace-nowrap text-sm font-semibold ${nameClasses}`}
                  >
                    {item.name}
                  </span>
                  <span className={`text-xs ${descriptionClasses}`}>
                    {item.description}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Technologies;