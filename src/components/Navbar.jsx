import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { FiGithub } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Page load pe theme check karega
  useEffect(() => {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Toggle function
  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
      setDarkMode(true);
    }
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden md:flex fixed top-0 left-0 w-full z-50 justify-between items-center text-black dark:text-gray-100 px-20 py-3 font-nav bg-white/30 dark:bg-[#111318]/80 backdrop-blur-md transition-colors duration-300">
        {/* Logo Section */}
        <div className="logo-container flex items-center">
          <h1 className="font-logo text-3xl tracking-tight font-bold text-orange-400">
            Kiran Thakur
          </h1>
        </div>

        {/* Link Section */}
        <ul className="flex gap-6 items-center font-semibold text-sm">
          <li className="hover:text-pink-400 cursor-pointer transition-colors duration-300">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-pink-400 cursor-pointer transition-colors duration-300">
            <Link to="/about">About</Link>
          </li>
          <a href="#skills">
            <li className="hover:text-pink-400 cursor-pointer transition-colors duration-300">
              Skills
            </li>
          </a>
          <li className="hover:text-pink-400 cursor-pointer transition-colors duration-300">
            <Link to="/project">Projects</Link>
          </li>
          <li className="hover:text-pink-400 cursor-pointer transition-colors duration-300">
            <Link to="/contact">Contact</Link>
          </li>

          {/* 🌙 Toggle Button 🌙 */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle Theme"
          >
            {darkMode ? (
              <FaSun className="text-yellow-500 text-lg" />
            ) : (
              <FaMoon className="text-gray-700 dark:text-gray-300 text-lg" />
            )}
          </button>

          <a
            href="https://github.com/Kiranthakurcoder/resumeweb.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-orange-400 w-28 rounded-3xl border border-amber-400 p-2 justify-center hover:bg-pink-400 transition-colors duration-300 text-black"
          >
            <FiGithub className="text-base" />
            <li className="text-center">GitHub</li>
          </a>
        </ul>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/30 dark:bg-[#111318]/80 shadow-md px-6 py-3 flex justify-between items-center font-nav text-black dark:text-gray-100 transition-colors duration-300">
        {/* Logo */}
        <div className="font-logo text-xl font-bold text-orange-400">
          Kiran Thakur
        </div>

        {/* Hamburger Icon & Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {darkMode ? (
              <FaSun className="text-yellow-500 text-lg" />
            ) : (
              <FaMoon className="text-gray-700 dark:text-gray-300 text-lg" />
            )}
          </button>

          <div
            onClick={toggleMenu}
            className="text-2xl text-pink-500 cursor-pointer"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <ul className="md:hidden fixed top-16 left-0 w-full bg-white dark:bg-[#111318] text-black dark:text-gray-100 backdrop-blur-md shadow-md flex flex-col items-center gap-4 py-6 z-40 font-nav font-semibold transition-colors duration-300">
          <li>
            <Link to="/" onClick={toggleMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={toggleMenu}>
              About
            </Link>
          </li>
          <li>
            <a href="#skills" onClick={toggleMenu}>
              Skills
            </a>
          </li>
          <li>
            <Link to="/project" onClick={toggleMenu}>
              Projects
            </Link>
          </li>
          <li>
            <Link to="/register" onClick={toggleMenu}>
              Register
            </Link>
          </li>
          <li>
            <Link to="/login" onClick={toggleMenu}>
              Login
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={toggleMenu}>
              Contact
            </Link>
          </li>
          <a
            href="https://github.com/Kiranthakurcoder/resumeweb.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-orange-400 w-28 rounded-3xl border border-amber-400 p-2 justify-center hover:bg-pink-400 transition-colors duration-300 text-black"
          >
            <FiGithub className="text-base" />
            <li className="text-center">GitHub</li>
          </a>
        </ul>
      )}
    </>
  );
};

export default Navbar;
