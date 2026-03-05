import React, { useState } from "react";
import logo from "../assets/Logo.svg";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full mt-6 bg-transparent fixed z-50" role="navigation">
      <div className="px-2">
        <div className="container max-w-7xl w-full mx-auto">
          {/* Nav Wrapper */}
          <div className="flex justify-between items-center w-full">
            {/* 1️⃣ Logo Div */}
            <div className="flex items-center">
              <a href="/" aria-label="Home">
                <img
                  src={logo}
                  alt="Logo"
                  className="h-10 w-auto object-contain"
                />
              </a>
            </div>

            {/* 2️⃣ Nav Menu Div (Desktop) */}
            <div className="hidden md:flex justify-between items-center bg-white p-1.5 rounded-sm">
              {["About", "Work", "Services", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const section = document.getElementById(item.toLowerCase());
                    section?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="
        flex justify-between
        pt-1 pb-1
        px-4
        text-[1rem]
        leading-[1.1]
        bg-white
        text-black
        transition-all duration-300
        hover:bg-yellow-500
        hover:text-black
        active:bg-yellow-500
        active:text-black
      "
                >
                  {item}
                </button>
              ))}
            </div>

            {/* 3️⃣ Get in Touch Button (Desktop) */}
            <button
              className="
              hidden md:block
              px-6.5 py-2.5
              bg-yellow-500
              text-black
              rounded-md
              transition-all duration-300
              hover:bg-white
              hover:text-black
              active:bg-white
              active:text-black
            "
            >
              Get in Touch
            </button>

            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
                className="text-2xl text-white focus:outline-none"
              >
                {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {isOpen && (
            <div className="md:hidden mt-4 bg-white p-1.5 rounded-sm flex flex-col">
              {["About", "Work", "Blog", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="
                  flex justify-between
                  pt-1 pb-1
                  px-4
                  text-[1rem]
                  leading-[1.1]
                  bg-white
                  text-black
                  transition-all duration-300
                  hover:bg-yellow-500
                  hover:text-black
                  active:bg-yellow-500
                  active:text-black
                "
                >
                  {item}
                </a>
              ))}

              <button
                className="
                mt-2
                px-6.5 py-2.5
                bg-yellow-500
                text-black
                rounded-md
                text-[1rem]
                transition-all duration-300
                hover:bg-white
                hover:text-black
                active:bg-white
                active:text-black
              "
              >
                Get in Touch
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
