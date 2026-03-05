import React, { useEffect, useRef } from "react";
import gsap from "gsap";

import partner1 from "../assets/Sisila.svg";
import partner2 from "../assets/convertkit.svg";
import partner3 from "../assets/doradesign.svg";
import partner4 from "../assets/wavefun.svg";
import partner5 from "../assets/proline.svg"; // Add more partners as needed

const partners = [partner1, partner2, partner3, partner4, partner5];

const Partners: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const totalWidth = marquee.scrollWidth / 2;

    const animation = gsap.fromTo(
      marquee,
      { x: 0 },
      {
        x: -totalWidth,
        duration: 15,
        ease: "none",
        repeat: -1,
      }
    );

    return () => {
      animation.kill();
    };
  }, []);

  return (
    <section className="py-20 overflow-hidden">
      
      {/* Container (Text Only) */}
      <div className="max-w-7xl w-full mx-auto px-1">
        <div className="flex flex-col gap-8">
          <p className="text-center text-gray-300 text-[1.125rem] leading-[1.1] mb-4">
            Proudly serving some of the top global companies
          </p>
        </div>
      </div>

      {/* FULL WIDTH MARQUEE */}
      <div className="relative w-full overflow-hidden mt-12">
        
        <div
          ref={marqueeRef}
          className="flex gap-32 w-max px-10"
        >
          {[...partners, ...partners].map((logo, index) => (
            <div key={index} className="flex items-center justify-center">
              <img
                src={logo}
                alt="Partner Logo"
                className="h-14 w-auto object-contain opacity-80"
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Partners;