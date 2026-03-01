"use client";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "E-Farming Platform",
    short: "Smart agriculture management system",
    logo: "EF",
    details: [
      "Pesticide & fertilizer management",
      "Labor tracking & expert advisory",
      "Role-based dashboards",
      "Optimized REST APIs",
    ],
    tech: ["Spring Boot", "React", "MySQL", "REST"],
    github: "",
    live: "",
  },
  {
    title: "Auto Solution",
    short: "Second-hand vehicle marketplace",
    logo: "AS",
    details: [
      "Buy & sell vehicles",
      "Admin moderation panel",
      "Search & filtering",
      "Secure authentication",
    ],
    tech: ["Spring Boot", "React", "MySQL"],
    github: "",
    live: "",
  },
 
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 relative z-10">
      <h2 className="text-4xl font-bold text-center mb-20">
        Projects
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            whileHover={{ scale: 1.06 }}
            className="group glass p-8 card-3d relative overflow-hidden"
          >
            {/* PROJECT LOGO */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="
                w-16 h-16 rounded-full 
                bg-gradient-to-br from-cyberPrimary via-cyberAccent to-cyberMagenta
                flex items-center justify-center
                text-black font-bold text-xl
                mb-6
                glow
              "
            >
              {project.logo}
            </motion.div>

            {/* TITLE */}
            <h3 className="text-xl font-semibold text-white">
              {project.title}
            </h3>

            <p className="text-slate-400 mt-2 text-sm">
              {project.short}
            </p>

            {/* TECH BADGES */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tech.map((tech, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.15 }}
                  className="
                    px-3 py-1 rounded-full text-xs
                    bg-cyberPrimary/10 text-cyberPrimary
                    border border-cyberPrimary/30
                    backdrop-blur-md
                  "
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* HOVER OVERLAY */}
            <div
              className="
                absolute inset-0 bg-black/85 backdrop-blur-md
                opacity-0 group-hover:opacity-100
                transition duration-500
                p-8 flex flex-col justify-between
              "
            >
              <div>
                <h4 className="text-lg font-semibold text-cyberAccent mb-3">
                  Highlights
                </h4>
                <ul className="list-disc list-inside text-sm text-slate-300 space-y-2">
                  {project.details.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 mt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 text-sm text-cyberPrimary hover:text-white"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-2 text-sm text-cyberAccent hover:text-white"
                  >
                    <FaExternalLinkAlt /> Live
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
