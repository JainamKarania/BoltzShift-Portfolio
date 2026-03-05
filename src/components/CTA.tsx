import React from "react";
import { HiCheck } from "react-icons/hi";

const CTA: React.FC = () => {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#FAD007] text-black">
      
      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6">
        
        {/* Wrapper */}
        <div className="flex flex-col items-center justify-center gap-8 text-center animate-fadeUp">
          
          {/* Heading */}
          <h3 className="text-[2.2rem] sm:text-[2.6rem] md:text-[3rem] lg:text-[3.2rem] leading-[1.1] font-semibold max-w-3xl">
            Let’s Build Something Amazing Together
          </h3>

          {/* Text Block */}
          <p className="text-[0.95rem] sm:text-[1rem] md:text-[1.05rem] leading-relaxed max-w-2xl">
            Ready to elevate your brand with powerful digital experiences?
            Get in touch today and receive a free quotation tailored to your needs.
          </p>

          {/* Button */}
          <button
            className="
            px-8 py-4
            bg-black
            text-white
            font-semibold
            rounded-md
            transition-all duration-300
            hover:scale-105
            hover:bg-neutral-900
            active:scale-95
            "
          >
            Get a Free Quotation
          </button>

          {/* Features Block */}
          <div className="flex gap-6 flex-wrap justify-center mt-4">
            
            {/* Feature 1 */}
            <div className="flex items-center gap-3 transition-transform duration-300 hover:scale-105">
              <span className="flex items-center justify-center w-6 h-6 bg-black rounded-full">
                <HiCheck className="text-white text-sm" />
              </span>
              <span className="font-medium text-sm sm:text-base">
                Free Consultation
              </span>
            </div>

            {/* Feature 2 */}
            <div className="flex items-center gap-3 transition-transform duration-300 hover:scale-105">
              <span className="flex items-center justify-center w-6 h-6 bg-black rounded-full">
                <HiCheck className="text-white text-sm" />
              </span>
              <span className="font-medium text-sm sm:text-base">
                No Hidden Charges
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;