"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 relative z-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center"
      >
        {/* LEFT: IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1 }}
          className="flex justify-center md:justify-start"
        >
          <div
            className="
              relative w-72 h-80 rounded-2xl overflow-hidden
              border border-cyberPrimary
              shadow-[0_0_50px_rgba(34,211,238,0.25)]
              animate-glow
            "
          >
            <Image
              src="/about.jpg"   // put your image in /public/about.jpg
              alt="About Suraj Patil"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* RIGHT: CONTENT */}
        <div>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-4xl font-bold mb-6"
          >
            About <span className="text-cyberPrimary">Me</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-cyberMuted leading-relaxed mb-6"
          >
            I’m a passionate&nbsp;<span className="text-cyberPrimary font-semibold">Software Engineer </span>
            with a strong foundation in backend systems, API design, and scalable application
            architecture. I specialize in building reliable software that performs under real-world
            conditions while maintaining clean and maintainable code.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 1 }}
            className="text-cyberMuted leading-relaxed mb-8"
          >
            From developing enterprise tools to creating full-stack platforms, I focus on solving
            complex problems with efficient design, strong logic, and modern technologies.
            I believe great software is not just written — it’s engineered.
          </motion.p>

          {/* HIGHLIGHT CARDS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 1 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            <div className="glass p-6 hover:scale-105 transition card-3d">
              <h4 className="text-cyberPrimary font-semibold mb-2">
                Problem Solver
              </h4>
              <p className="text-sm text-cyberMuted">
                I enjoy breaking down complex systems and designing clean, efficient solutions.
              </p>
            </div>

            <div className="glass p-6 hover:scale-105 transition card-3d">
              <h4 className="text-cyberPrimary font-semibold mb-2">
                Engineering Mindset
              </h4>
              <p className="text-sm text-cyberMuted">
                Focused on performance, scalability, and maintainability in every project.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
