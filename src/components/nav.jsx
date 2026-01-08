import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import navbg from "/assets/fbg.jpeg";

export default function Nav() {
  const [openNav, setOpenNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpenNav(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isTransparent = isHomePage && !scrolled;

  // Helper to check if a path is active
  const isActive = (path) => location.pathname === path;

  // Navigation items array for reuse
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
    { name: "Demo", path: "/demo" },
  ];

  const navLinks = (
    <ul
      className={`flex flex-col lg:flex-row lg:items-center gap-10 text-lg font-medium transition-colors ${
        isTransparent ? "text-white" : "text-gray-900"
      }`}
    >
      {navItems.map((item) => (
        <li key={item.name}>
            <Link
            to={item.path}
            className={`  hover:text-[#0e527f] transition-colors lg:text-sm ${
              isActive(item.path) ? `font-bold  ${isTransparent ? "text-[#64c1ff]" : "text-[#0b3c5d]"}` : ""
            } ${isTransparent && !isActive(item.path) ? "" : ""}`}
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-2 lg:py-2 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white/90 backdrop-blur-md shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-32">
        <div className="flex items-center justify-between h-8 lg:h-10">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img
                className="transition-all duration-300 h-5 lg:h-7 w-auto"
                src={
                  isTransparent
                    ? "/assets/logoandname.png"
                    : "/assets/logoandnamecolor.png"
                }
                alt="Logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">{navLinks}</div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpenNav(!openNav)}
            className={`lg:hidden focus:outline-none ${
              isTransparent ? "text-white" : "text-gray-900"
            } hover:opacity-80 transition`}
            aria-label="Toggle menu"
          >
            {openNav ? (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {openNav && (
        <div
          className="nav lg:hidden fixed inset-0 z-50 bg-black/50 transition-all duration-300"
          onClick={() => setOpenNav(false)}
        >
          <div
            className="absolute inset-x-0 top-0 h-screen bg-center bg-cover w-full px-4 py-3 animate-slideDown transition-all duration-300"
            style={{ backgroundImage: `url(${navbg})` }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-0">
              <img
                className="h-5 lg:h-8 w-auto"
                src="/assets/logoandname.png"
                alt=""
              />
              <button
                onClick={() => setOpenNav(false)}
                className="p-0 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors"
                aria-label="Close menu"
              >
                <X size={24} className="text-gray-50 font-bold" />
              </button>
            </div>

            <div className="flex flex-col justify-between h-[95%]">
              <nav className="px-5 pt-12 py-4">
                <ul className="space-y-1">
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.path}
                        onClick={() => setOpenNav(false)}
                        className={`block py-4 px-4 text-6xl transition-all duration-200 rounded-lg
                          ${
                            isActive(item.path)
                              ? "font-extrabold text-[#5faf4b] bg-[#fffff]/10"
                              : "font-bold text-gray-50 hover:bg-[#5faf4b]/10 hover:text-[#5faf4b] active:bg-[#5faf4b]/20"
                          }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="px-2 pb-2 space-y-3">
                <Link
                  to="/demo"
                  onClick={() => setOpenNav(false)}
                  className="block w-full py-3 px-3 text-center text-2xl font-bold text-[#0e527f] 
                             bg-[#ffffff] rounded-lg hover:bg-[#5faf4b] 
                             hover:text-white transition-all duration-200"
                >
                  Request Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
