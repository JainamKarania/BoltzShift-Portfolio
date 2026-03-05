import React from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { FiLayers } from "react-icons/fi";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
}

const servicesData: ServiceItem[] = [
  {
    id: 1,
    title: "Branding",
    description:
      "I create efficient, adaptable, and engaging websites. No predefined patterns. No sluggish, complex code.",
  },
  {
    id: 2,
    title: "Design",
    description:
      "I create efficient, adaptable, and engaging websites. No predefined patterns. No sluggish, complex code.",
  },
  {
    id: 3,
    title: "Development",
    description:
      "I create efficient, adaptable, and engaging websites. No predefined patterns. No sluggish, complex code.",
  },
  {
    id: 4,
    title: "Art Direction",
    description:
      "I create efficient, adaptable, and engaging websites. No predefined patterns. No sluggish, complex code.",
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-20 lg:py-24">

      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6">

        {/* Wrapper */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Heading Section */}
          <div className="flex flex-col gap-4 w-full lg:w-1/3">

            <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.25rem] leading-[1.1] font-bold">
              KNOW OUR <br /> SERVICES
            </h2>

            <p className="text-[0.95rem] sm:text-[1rem] md:text-[1.125rem] text-gray-300 leading-relaxed">
              Our exceptional design services
            </p>

          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 w-full lg:w-2/3">

            {servicesData.map((service) => (
              <div
                key={service.id}
                className="
                flex flex-col
                gap-10
                p-6 sm:p-8
                bg-[#39393B]
                rounded-md
                transition-all duration-300
                hover:bg-[#FAD007]
                hover:text-black
                group
                "
              >

                {/* Icons */}
                <div className="flex justify-between items-center w-full">

                  <FiLayers className="text-2xl sm:text-3xl" />

                  <HiOutlineArrowUpRight className="text-xl sm:text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />

                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">

                  <h3 className="text-[1.5rem] sm:text-[1.75rem] md:text-[2rem] font-semibold leading-[1.2]">
                    {service.title}
                  </h3>

                  <p className="text-[0.9rem] sm:text-[0.95rem] md:text-[1rem] leading-relaxed">
                    {service.description}
                  </p>

                </div>

              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;