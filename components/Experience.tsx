"use client";
import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experience = [
 {
  role: "Software Engineer",
  company: "Motwane Manufacturing Company Pvt. Ltd.",
  type: "Full-time · On-site",
  location: "Nashik, Maharashtra, India",
  year: "Jul 2025 – Present",
  summary:
    "Developing a full-stack Job Card Management System to streamline work order tracking and internal operations.",
  details: [
    "Built backend services using Java, Spring Boot, and REST APIs.",
    "Developed responsive frontend using React.js.",
    "Implemented MVC architecture for scalable and maintainable code.",
    "Integrated MySQL using Spring Data JPA for efficient data handling.",
    "Involved in full development lifecycle including design, development, and optimization."
  ],
  skills: "Java, Spring Boot, React.js, REST APIs, MySQL, Spring Data JPA, Git"
},
  {
    role: "Software Developer Intern",
    company: "Intellisys IT Solutions Pvt. Ltd",
    type: "Full-time · On-site",
    location: "Pune, Maharashtra, India",
    year: "Aug 2024 – Jul 2025",
    summary:
      "Assisted in development and maintenance of software applications across multiple projects.",
    details: [
      "Collaborated with team members on various project tasks.",
      "Wrote clean, efficient, and well-documented code.",
      "Participated in code reviews and design discussions.",
      "Adapted quickly to new technologies and frameworks.",
    ],
    skills: "Java, Spring Boot, MySQL, APIs, Code Reviews",
  },
  {
    role: "Project Trainee",
    company: "WeblineIndia",
    type: "Trainee",
    location: "Ahmedabad, Gujarat, India",
    year: "Jan 2022 – Jul 2022",
    summary:
      "Gained real-world exposure to software development and professional workflows.",
    details: [
      "Assisted in web development tasks and debugging.",
      "Worked under senior developers on live projects.",
      "Improved technical and collaboration skills.",
    ],
    skills: "HTML, CSS, JavaScript, Web Development",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 relative z-10">
      <h2 className="text-4xl font-bold text-center mb-20">
        Professional Experience
      </h2>

      <div className="max-w-6xl mx-auto relative">
        {/* VERTICAL TIMELINE LINE */}
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyberPrimary via-cyberAccent to-cyberMagenta opacity-40 -translate-x-1/2" />

        <div className="space-y-24">
          {experience.map((item, index) => (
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
              {/* TIMELINE NODE */}
              <div className="absolute left-1/2 top-8 -translate-x-1/2 z-10">
                <div className="w-10 h-10 rounded-full bg-[#05060f] border border-cyberPrimary flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.4)]">
                  <FaBriefcase className="text-cyberPrimary" />
                </div>
              </div>

              {/* CARD */}
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="group glass p-8 md:w-[45%] card-3d relative overflow-hidden"
              >
                {/* BASIC VIEW */}
                <div>
                  <span className="text-xs tracking-widest text-cyberAccent uppercase">
                    {item.year}
                  </span>

                  <h3 className="text-xl font-semibold mt-2">
                    {item.role}
                  </h3>

                  <p className="text-cyberPrimary mt-1">{item.company}</p>

                  <p className="text-sm text-slate-400 mt-1">
                    {item.type} · {item.location}
                  </p>

                  <p className="text-slate-400 mt-4 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* HOVER DETAILS */}
                <div
                  className="
                    absolute inset-0 
                    bg-black/85 backdrop-blur-md 
                    opacity-0 
                    group-hover:opacity-100
                    transition-all duration-500
                    p-8
                    flex flex-col justify-center
                  "
                >
                  <h4 className="text-lg font-semibold text-cyberPrimary mb-4">
                    Responsibilities
                  </h4>

                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-2">
                    {item.details.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  <p className="text-xs text-slate-400 mt-5">
                    <span className="text-cyberAccent">Skills:</span>{" "}
                    {item.skills}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
