import React, { useState } from "react";
import work1 from "../assets/img-01.png";
import work2 from "../assets/image-02.png";
import work3 from "../assets/image-03.png";
import work4 from "../assets/image-04.png";
import "../index.css"

interface WorkItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

const worksData: WorkItem[] = [
  {
    id: 1,
    title: "Fortknox Chat Application",
    description: "Branding & Design",
    image: work1,
  },
  {
    id: 2,
    title: "Boston RealEstate App",
    description: "Branding & Ui",
    image: work2,
  },
  {
    id: 3,
    title: "Boltzshift - Portfolio",
    description: "Design & Development",
    image: work3,
  },
  {
    id: 4,
    title: "Croma - Agency",
    description: "Branding & Web",
    image: work4,
  },
];

const Works: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleWorks = showAll ? worksData : worksData.slice(0, 2);

  return (
    <section id="work" className="py-20">

      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8">

        <div className="flex flex-col gap-16 md:gap-18">

          {/* Heading */}
          <div className="flex flex-col gap-2 items-center text-center animate-fadeIn">
            <h2 className="text-[1.75rem] sm:text-[2rem] leading-[1.1] font-bold mb-2">
              Our Works
            </h2>

            <p className="text-[1rem] md:text-[1.125rem] leading-[1.4] text-gray-300">
              A selection of projects showcasing our creativity and expertise.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">

            {visibleWorks.map((work) => (
              <div
                key={work.id}
                className="flex flex-col items-start gap-[0.2rem] opacity-0 animate-fadeUp"
              >

                {/* Image */}
                <div className="w-full overflow-hidden mb-4 rounded-md">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-[1.5rem] sm:text-[1.8rem] md:text-[2rem] leading-[1.1] font-semibold">
                    {work.title}
                  </h3>

                  <p className="text-[1rem] md:text-[1.125rem] leading-[1.4] text-gray-300">
                    {work.description}
                  </p>
                </div>

              </div>
            ))}

          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 bg-yellow-500 text-black rounded-md transition-all duration-300 hover:bg-white hover:scale-105"
            >
              {showAll ? "View Less" : "View More"}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Works;