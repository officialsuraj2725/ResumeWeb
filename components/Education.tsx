"use client";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    title: "PG-DAC",
    institute: "Centre for Development of Advanced Computing (C-DAC)",
    year: "Mar 2023 – Dec 2023",
    description:
      "Advanced Diploma in Computing. Focused on enterprise Java, backend systems, and full-stack development.",
    skills:
      "OOAD, Java, Spring Boot, Spring Framework, PostgreSQL, MySQL, Hibernate (ORM), JDBC, Java Web Services, AOP, PL/SQL, APIs, HTML, CSS, JavaScript, Debugging",
  },
  {
    title: "B.Tech in Computer Engineering",
    institute:
      "Dr Babasaheb Ambedkar Technological University — D. N. Patel College of Engineering, Shahada",
    year: "Jul 2018 – Aug 2022",
    description:
      "Strong foundation in software engineering, object-oriented programming, and system design.",
    skills:
      "Spring Boot, Spring Framework, Design Patterns, Hibernate, Unit Testing",
    grade: "Grade: A",
  },
  {
    title: "12th (Science)",
    institute: "Kai Sau G. F. Patil Jr College, Shahada",
    year: "Apr 2017 – Jun 2018",
    description:
      "Completed higher secondary education with focus on science and mathematics.",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 relative z-10">
      <h2 className="text-4xl font-bold text-center mb-20">
        Education
      </h2>

      <div className="max-w-5xl mx-auto relative">
        {/* TIMELINE LINE */}
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyberPrimary via-cyberAccent to-cyberMagenta opacity-40 -translate-x-1/2" />

        <div className="space-y-20">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className={`relative flex flex-col md:flex-row ${
                index % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* ICON NODE */}
              <div className="absolute left-1/2 top-6 -translate-x-1/2 z-10">
                <div className="w-10 h-10 rounded-full bg-[#05060f] border border-cyberPrimary flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.4)]">
                  <FaGraduationCap className="text-cyberPrimary" />
                </div>
              </div>

              {/* CARD */}
             <motion.div
  whileHover={{ scale: 1.06 }}
  className="group glass p-8 md:w-[45%] card-3d relative overflow-hidden"
>
  {/* BASIC INFO */}
  <span className="text-xs tracking-widest text-cyberAccent uppercase">
    {item.year}
  </span>

  <h3 className="text-xl font-semibold mt-2">
    {item.title}
  </h3>

  <p className="text-cyberPrimary mt-1">
    {item.institute}
  </p>

  {item.grade && (
    <p className="text-sm text-cyberAccent mt-1">{item.grade}</p>
  )}

  <p className="text-slate-400 mt-3 leading-relaxed">
    {item.description}
  </p>

  {/* HOVER DETAILS */}
  {item.skills && (
    <div
      className="
        absolute inset-0 
        bg-black/80 backdrop-blur-md 
        opacity-0 
        group-hover:opacity-100
        transition-all duration-500
        p-8
        flex flex-col justify-center
      "
    >
      <h4 className="text-lg font-semibold text-cyberPrimary mb-4">
        Core Skills
      </h4>

      <p className="text-sm text-slate-300 leading-relaxed">
        {item.skills}
      </p>
    </div>
  )}
</motion.div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
