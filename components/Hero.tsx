"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 relative z-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center"
      >
        {/* LEFT: TEXT */}
        <div className="text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold leading-tight"
          >
            Crafting{" "}
            <span className="bg-gradient-to-r from-cyberPrimary via-cyberAccent to-cyberMagenta bg-clip-text text-transparent">
              Intelligent Software
            </span>
            <br />
            for the Future
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="mt-6 text-lg text-cyberMuted max-w-xl"
          >
            I am <span className="text-cyberPrimary font-semibold">Suraj Patil</span>,
            a full-stack software engineer focused on building scalable systems,
            clean architectures, and high-performance applications with a
            futuristic design mindset.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="mt-10 flex flex-col sm:flex-row gap-5 sm:gap-6"
          >
            <a
              href="#projects"
              className="px-7 py-3 rounded-lg bg-cyberPrimary text-black font-semibold
                         hover:scale-110 transition text-center"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-7 py-3 rounded-lg border border-cyberPrimary
                         text-cyberPrimary hover:bg-cyberPrimary hover:text-black
                         transition text-center"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* RIGHT: PROFILE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex justify-center md:justify-end"
        >
          <div
            className="
              relative w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden
              border border-cyberPrimary
              shadow-[0_0_40px_rgba(34,211,238,0.35)]
              animate-glow
            "
          >
            <Image
              src="/profile.jpg"   // <-- put your image in /public/profile.jpg
              alt="Suraj Patil"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
