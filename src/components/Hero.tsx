import React, { useEffect, useRef } from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { gsap } from "gsap";
import heroImg1 from "../assets/img-bg.png";
import heroImg2 from "../assets/video-reel.png";

const Hero: React.FC = () => {
  const img1Ref = useRef<HTMLImageElement | null>(null);
  const img2Ref = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (img1Ref.current && img2Ref.current) {

      // Floating animation for image 1
      gsap.to(img1Ref.current, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Floating animation for image 2
      gsap.to(img2Ref.current, {
        y: -25,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-48 overflow-hidden">
      
      {/* Radial Gold Background */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div
          className="
          w-300 h-150
          bg-[radial-gradient(circle,rgba(234,179,8,0.45)_0%,rgba(234,179,8,0.2)_40%,rgba(0,0,0,0)_70%)]
          blur-[250px]
        "
        />
      </div>

      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4">

        {/* Wrapper */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center gap-10 md:gap-12">

          {/* Heading */}
          <div className="w-full">

            {/* Row 1 */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              
              <h1 className="text-[2.8rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[1.1] font-semibold">
                WE ARE
              </h1>

              <img
                ref={img1Ref}
                src={heroImg1}
                alt="Creative Visual"
                className="w-28 sm:w-40 md:w-48 lg:w-56 object-cover rounded-full"
              />

              <h1 className="text-[2.8rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[1.1] font-semibold">
                CREATIVE
              </h1>

            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mt-4 md:mt-6">

              <h1 className="text-[2.8rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[1.1] font-semibold">
                AGENCIES
              </h1>

              <img
                ref={img2Ref}
                src={heroImg2}
                alt="Video Reel"
                className="w-36 sm:w-52 md:w-64 lg:w-[18rem] object-contain rounded-full"
              />

              <div className="max-w-50 text-left">
                <p className="text-[1rem] sm:text-[1.2rem] md:text-[1.5rem] leading-[1.1]">
                  Award-winning studio
                  <br />
                  based in San Francisco
                </p>
              </div>

            </div>

          </div>

          {/* Paragraph */}
          <p className="text-[1rem] md:text-[1.125rem] leading-normal max-w-xl md:max-w-2xl text-gray-300">
            We craft innovative digital experiences that blend creativity,
            strategy, and technology to build brands that stand out globally.
          </p>

          {/* Button */}
          <button
            className="
              flex items-center gap-2
              py-3 md:py-4
              px-6 md:px-8
              bg-yellow-500
              text-black
              rounded-md
              transition-all duration-300
              hover:bg-black
              hover:text-white
              hover:-translate-y-1
            "
          >
            Book a Demo
            <HiOutlineArrowUpRight className="text-xl" />
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;