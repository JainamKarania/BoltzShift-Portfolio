import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import logo from "../assets/Logo-black.svg";

const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

  return (
    <section className="pt-16 md:pt-20 pb-6 bg-white text-black">
      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Block 1 - Logo + Social */}
          <div className="flex flex-col items-start justify-between gap-6">
            <img src={logo} alt="Logo" className="h-8 sm:h-10 w-auto" />

            <div className="flex gap-4">
              <FaFacebookF className="text-lg sm:text-xl cursor-pointer transition-opacity duration-300 hover:opacity-70" />
              <FaTwitter className="text-lg sm:text-xl cursor-pointer transition-opacity duration-300 hover:opacity-70" />
              <FaInstagram className="text-lg sm:text-xl cursor-pointer transition-opacity duration-300 hover:opacity-70" />
            </div>
          </div>

          {/* Block 2 - Section Links */}
          <div className="flex flex-col gap-5 items-start">
            <h4 className="font-semibold text-base md:text-lg">Sections</h4>

            <ul className="flex flex-col gap-3 text-sm md:text-base">
              <li
                onClick={() => scrollToSection("about")}
                className="cursor-pointer transition-opacity hover:opacity-70"
              >
                About Us
              </li>

              <li
                onClick={() => scrollToSection("services")}
                className="cursor-pointer transition-opacity hover:opacity-70"
              >
                Services
              </li>

              <li
                onClick={() => scrollToSection("contact")}
                className="cursor-pointer transition-opacity hover:opacity-70"
              >
                Contact Us
              </li>
            </ul>
          </div>

          {/* Block 3 - Pages Links */}
          <div className="flex flex-col gap-5 items-start">
            <h4 className="font-semibold text-base md:text-lg">Pages</h4>

            <ul className="flex flex-col gap-3 text-sm md:text-base">
              <li className="cursor-pointer transition-opacity hover:opacity-70">
                Careers
              </li>
              <li className="cursor-pointer transition-opacity hover:opacity-70">
                Privacy Policy
              </li>
              <li className="cursor-pointer transition-opacity hover:opacity-70">
                Integrations
              </li>
              <li className="cursor-pointer transition-opacity hover:opacity-70">
                T&C
              </li>
              <li className="cursor-pointer transition-opacity hover:opacity-70">
                Cookies Policy
              </li>
            </ul>
          </div>

          {/* Block 4 - Contact Info */}
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-base md:text-lg">
                Contact
              </h4>

              <p className="text-sm md:text-base">hello@agency.com</p>

              <p className="text-sm md:text-base">+1 (123) 456-7890</p>
            </div>

            <div>
              <h4 className="font-semibold mb-2 text-base md:text-lg">
                Address
              </h4>

              <p className="text-sm md:text-base leading-relaxed">
                123 Market Street <br />
                San Francisco, CA <br />
                United States
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 md:mt-16 text-center text-xs sm:text-sm border-t border-gray-200 pt-6 px-4">
        © {new Date().getFullYear()} Your Agency. All rights reserved.
      </div>
    </section>
  );
};

export default Footer;
