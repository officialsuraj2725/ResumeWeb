"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-6 relative z-10 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto glass p-14 card-3d"
      >
        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Let’s <span className="text-cyberPrimary">Build</span> Something
          Together
        </h2>

        {/* SUBTEXT */}
        <p className="text-slate-400 text-lg mb-10">
          I’m always open to discussing new opportunities, challenging projects,
          or innovative ideas. Feel free to reach out.
        </p>

        {/* EMAIL CTA */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          href="mailto:psurajsp7@gmail.com"
          className="
            inline-flex items-center gap-3
            px-8 py-4 rounded-full
            bg-gradient-to-r from-cyberPrimary to-cyberAccent
            text-black font-semibold
            shadow-[0_0_40px_rgba(34,211,238,0.35)]
            mb-12
          "
        >
          <FaEnvelope />
          psurajsp7@gmail.com
        </motion.a>

        {/* SOCIAL LINKS */}
        <div className="flex justify-center gap-8 text-xl">
          <motion.a
            whileHover={{ scale: 1.2, rotate: 5 }}
            href="https://github.com"
            target="_blank"
            className="
              w-12 h-12 rounded-full
              flex items-center justify-center
              border border-cyberPrimary
              text-cyberPrimary
              hover:bg-cyberPrimary hover:text-black
              transition
            "
          >
            <FaGithub />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.2, rotate: -5 }}
            href="https://www.linkedin.com/in/surajpatil2725/"
            target="_blank"
            className="
              w-12 h-12 rounded-full
              flex items-center justify-center
              border border-cyberPrimary
              text-cyberPrimary
              hover:bg-cyberPrimary hover:text-black
              transition
            "
          >
            <FaLinkedinIn />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
