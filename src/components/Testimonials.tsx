import React from "react";
import person1 from "../assets/people-img.svg";
import person2 from "../assets/people-img-2.svg";
import company from "../assets/convert.svg";

const testimonials = [
  {
    quote: "I am looking forward to working with the Boltzshift again.",
    description:
      "I create efficient, adaptable, and engaging websites. No predefined patterns. No sluggish, complex code. Webflow forms the foundation of my web development approach. I employ it to provide safe, top-notch bespoke websites.",
    image: person1,
    name: "Sarah Johnson",
    designation: "Marketing Director",
    companyLogo: company,
  },
  {
    quote: "Anticipating the next chapter of collaboration with Boltzshift",
    description:
      "I create efficient, adaptable, and engaging websites. No predefined patterns. No sluggish, complex code. Webflow forms the foundation of my web development approach. I employ it to provide safe, top-notch bespoke websites.",
    image: person2,
    name: "Michael Chen",
    designation: "Product Manager",
    companyLogo: company,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-20">
      
      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4">

        <div className="flex flex-col gap-12 md:gap-16">

          {/* Heading */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center leading-[1.2]">
            Testimonials
          </h2>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-white text-black p-6 md:p-8 lg:p-10 flex flex-col gap-6 border border-gray-200 
                transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-2"
              >

                {/* Quote + Description */}
                <div className="border-b border-gray-300 pb-6 flex flex-col gap-3">
                  
                  <blockquote className="font-bold text-xl md:text-2xl lg:text-3xl leading-[1.4]">
                    “{item.quote}”
                  </blockquote>

                  <p className="text-sm md:text-base text-gray-700 leading-[1.6]">
                    {item.description}
                  </p>

                </div>

                {/* Person + Company */}
                <div className="flex items-center justify-between">

                  {/* Person */}
                  <div className="flex items-center gap-3 md:gap-4">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover transition-transform duration-300 hover:scale-110"
                    />

                    <div className="flex flex-col">
                      <span className="font-semibold text-sm md:text-base">
                        {item.name}
                      </span>
                      <span className="text-xs md:text-sm text-gray-500">
                        {item.designation}
                      </span>
                    </div>

                  </div>

                  {/* Company Logo */}
                  <img
                    src={item.companyLogo}
                    alt="Company Logo"
                    className="h-6 md:h-8 w-auto object-contain opacity-80"
                  />

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;