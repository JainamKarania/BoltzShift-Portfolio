import React from "react";

const processSteps = [
  {
    step: "01",
    title: "Research & Plan",
    description:
      "Design process is critical for gathering information, requirements, and other data you need in order to make informed decisions later.",
  },
  {
    step: "02",
    title: "Mock Up",
    description:
      "Creating a mock up is the step of the design process most people recognize — it’s the most visual part of the process In-depth sketching and brainstorming.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Implement the solution (often with the help of other professionals like programmers, printers, or manufacturers) Revise the solution as technical issues.",
  },
];

const Process: React.FC = () => {
  return (
    <section className="py-16 md:py-20 lg:py-24">

      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6">

        {/* Wrapper */}
        <div className="flex flex-col gap-16 md:gap-20">

          {/* Heading */}
          <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.25rem] font-bold text-center leading-[1.1]">
            Our Process
          </h2>

          {/* Process Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

            {processSteps.map((item, index) => (
              <div
                key={index}
                className="
                group
                flex flex-col
                items-start
                gap-6
                p-6 sm:p-8
                bg-[#FAD00712]
                rounded-md
                transition-all duration-300
                hover:bg-[#FAD007]
                hover:text-black
                hover:-translate-y-2
                "
              >

                {/* Step Number */}
                <span
                  className="
                  text-[#FAD007]
                  text-[3rem] sm:text-[4rem] md:text-[5rem]
                  font-semibold
                  transition-all duration-300
                  group-hover:text-black
                  group-hover:scale-110
                  "
                >
                  {item.step}
                </span>

                {/* Title */}
                <h3 className="text-[1.4rem] sm:text-[1.6rem] md:text-[1.8rem] font-semibold leading-[1.2]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[0.95rem] sm:text-[1rem] leading-relaxed text-gray-300 group-hover:text-black">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
};

export default Process;