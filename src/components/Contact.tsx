import React from "react";
import mapImage from "../assets/Map.png";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-20 lg:py-24">

      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6">

        {/* Wrapper */}
        <div className="flex flex-col gap-16 md:gap-20">

          {/* Heading Wrapper */}
          <div className="flex flex-col gap-4 items-center text-center">
            <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.2rem] font-bold leading-[1.1]">
              Get In Touch
            </h2>

            <p className="text-gray-400 text-[0.95rem] sm:text-[1rem] md:text-[1.1rem] max-w-xl leading-relaxed">
              Let’s discuss your next big idea. Fill out the form and our team
              will get back to you shortly.
            </p>
          </div>

          {/* Form + Map Wrapper */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Contact Form */}
            <div className="flex flex-col items-start justify-center">

              <form className="flex flex-col gap-10 w-full">

                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                  <input
                    type="text"
                    placeholder="Name"
                    required
                    className="
                    w-full bg-transparent
                    border-b border-[#FAD007]
                    py-3
                    transition-all duration-300
                    focus:outline-none
                    focus:border-white
                    focus:scale-[1.02]
                    "
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="
                    w-full bg-transparent
                    border-b border-[#FAD007]
                    py-3
                    transition-all duration-300
                    focus:outline-none
                    focus:border-white
                    focus:scale-[1.02]
                    "
                  />

                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                  <input
                    type="tel"
                    placeholder="Phone"
                    required
                    className="
                    w-full bg-transparent
                    border-b border-[#FAD007]
                    py-3
                    transition-all duration-300
                    focus:outline-none
                    focus:border-white
                    focus:scale-[1.02]
                    "
                  />

                  <input
                    type="text"
                    placeholder="Subject"
                    required
                    className="
                    w-full bg-transparent
                    border-b border-[#FAD007]
                    py-3
                    transition-all duration-300
                    focus:outline-none
                    focus:border-white
                    focus:scale-[1.02]
                    "
                  />

                </div>

                {/* Message */}
                <textarea
                  placeholder="Message"
                  required
                  rows={8}
                  className="
                  w-full bg-transparent
                  border-b border-[#FAD007]
                  py-3
                  transition-all duration-300
                  focus:outline-none
                  focus:border-white
                  focus:scale-[1.02]
                  resize-none
                  "
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  className="
                  mt-4
                  px-8 py-4
                  bg-[#FAD007]
                  text-black
                  font-semibold
                  rounded-md
                  transition-all duration-300
                  hover:bg-white
                  hover:scale-105
                  "
                >
                  Submit
                </button>

              </form>
            </div>

            {/* Map Wrapper */}
            <div className="flex items-center justify-center overflow-hidden rounded-md">

              <img
                src={mapImage}
                alt="Map Location"
                className="
                w-full h-full object-cover
                transition-transform duration-500
                hover:scale-105
                "
              />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;