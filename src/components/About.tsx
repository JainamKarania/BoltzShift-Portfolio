import React, { useRef, useEffect } from "react";
import aboutIcon from "../assets/icon-quote.svg";
import aboutImage from "../assets/image 2.png";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const About: React.FC = () => {

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {

      gsap.from(".about-reveal", {
        opacity: 0,
        y: 80,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-20 bg-black text-white">

      {/* Container */}
      <div ref={sectionRef} className="max-w-7xl w-full mx-auto px-4">

        {/* Top Wrapper */}
        <div className="flex flex-col lg:flex-row w-full gap-10">

          {/* Left */}
          <div className="about-reveal flex flex-col justify-between w-full lg:w-1/2">

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.2] mb-6">
              ABOUT THE <br />
              BOLTZSHIFT AGENCY
            </h3>

            <img
              src={aboutIcon}
              alt="About Icon"
              className="w-12 sm:w-16 h-auto object-contain"
            />

          </div>

          {/* Right */}
          <div className="about-reveal w-full lg:w-1/2">

            <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 leading-relaxed">
              We are a creative agency focused on crafting digital
              experiences that inspire, engage, and deliver measurable
              impact for forward-thinking brands.

              <br /><br />

              Our team blends strategy, design, and technology to
              transform ideas into meaningful and scalable solutions
              that stand out in todays competitive landscape.
            </p>

          </div>

        </div>
      </div>

      {/* Image */}
      <div className="about-reveal w-full overflow-hidden mt-16">

        <img
          src={aboutImage}
          alt="About Visual"
          className="w-full h-75 sm:h-100 lg:h-125 object-cover"
        />

      </div>

      {/* Bottom Wrapper */}
      <div className="max-w-7xl w-full mx-auto px-4 mt-20">

        <div className="flex flex-col lg:flex-row w-full gap-10">

          {/* Left Heading */}
          <div className="about-reveal w-full lg:w-3/4">

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              GET AQUANTED WITH
              <br />
              OUR KEY FACTS
            </h3>

          </div>

          {/* Stats */}
          <div className="about-reveal w-full lg:w-1/2">

            <div className="flex flex-col sm:flex-row justify-between w-full gap-10">

              {/* Stat 1 */}
              <div className="flex flex-col items-center text-center">
                <h4 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                  8.2
                  <span className="text-yellow-400">k</span>
                </h4>
                <p className="text-sm text-gray-300">
                  Trusted Users
                </p>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col items-center text-center">
                <h4 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                  120
                  <span className="text-yellow-400">+</span>
                </h4>
                <p className="text-sm text-gray-300">
                  Project Completed
                </p>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col items-center text-center">
                <h4 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                  97
                  <span className="text-yellow-400">%</span>
                </h4>
                <p className="text-sm text-gray-300">
                  Clients Satisfaction
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;