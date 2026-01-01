import React, { useState, useEffect } from "react";
import logo from "../assets/Cyberarrow-logo-new.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300">
        <nav
          className={`max-w-7xl mx-auto flex items-center justify-between px-8 py-4 border-b transition-all duration-300 ${
            scrolled
              ? "bg-black/50 backdrop-blur-md border-white/10 mt-0"
              : "bg-transparent border-transparent mt-4"
          }`}
        >
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <img src={logo} alt="" className="h-16" />
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
              <a href="#" className="hover:text-white transition-colors">
                Product
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                Solutions
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path
                    d="M1 1L5 5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                Partners
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path
                    d="M1 1L5 5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Resources
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="px-4 py-1.5 text-sm font-semibold border border-white/20 rounded-lg hover:bg-white/10 transition-colors">
              Book a demo
            </button>
          </div>
        </nav>{" "}
      </div>
    </>
  );
};

export default Navbar;
