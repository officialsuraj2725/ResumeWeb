"use client";
import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiMysql,
  SiTailwindcss,
  SiJavascript,
  SiDocker,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: <FaJava className="text-[#f89820]" /> },
  { name: "Spring", icon: <SiSpringboot className="text-[#6db33f]" /> },
  { name: "MySQL", icon: <SiMysql className="text-[#00758f]" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-[#f7df1e]" /> },
  { name: "React", icon: <FaReact className="text-[#61dafb]" /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-[#38bdf8]" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-[#e34c26]" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-[#2965f1]" /> },
  { name: "Git", icon: <FaGitAlt className="text-[#f34f29]" /> },
  { name: "GitHub", icon: <FaGithub className="text-white" /> },
  { name: "Docker", icon: <SiDocker className="text-[#0db7ed]" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative z-10">
      <h2 className="text-4xl font-bold text-center mb-14">Skills</h2>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8"
      >
        {skills.map((skill) => (
          <motion.div
            whileHover={{ scale: 1.15 }}
            key={skill.name}
            className="glass w-full h-32 flex flex-col items-center justify-center card-3d"
          >
            <div className="text-5xl mb-3">{skill.icon}</div>
            <span className="text-sm">{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
