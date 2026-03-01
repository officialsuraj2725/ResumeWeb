"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) =>
        document.querySelector(item.href)
      );

      sections.forEach((sec, i) => {
        if (!sec) return;
        const top = sec.getBoundingClientRect().top;
        if (top <= 150 && top > -300) {
          setActive(navItems[i].name);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl">
      <div className="glass flex items-center justify-between px-6 py-3">

        {/* LOGO */}
        <div className="text-xl font-bold tracking-wider text-cyberPrimary">
          SUR<span className="text-cyberMagenta">AJ</span>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-sm tracking-wide group"
            >
              <span
                className={`transition ${
                  active === item.name
                    ? "text-cyberPrimary"
                    : "text-cyberText"
                }`}
              >
                {item.name}
              </span>

              {/* Underline Animation */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] w-full origin-left scale-x-0
                bg-gradient-to-r from-cyberPrimary to-cyberMagenta
                transition-transform duration-300
                group-hover:scale-x-100 ${
                  active === item.name ? "scale-x-100" : ""
                }`}
              />
            </a>
          ))}
        </div>

        {/* HAMBURGER */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-cyberPrimary"
        >
          ☰
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-lg z-40 flex flex-col items-center justify-center"
        >
          <button
            className="absolute top-6 right-6 text-3xl text-cyberPrimary"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <div className="flex flex-col gap-8 text-xl">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-cyberText hover:text-cyberPrimary transition"
              >
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
