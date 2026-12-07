import React from "react";
import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiSocketdotio,
  SiRedux,
  SiJsonwebtokens,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Bootstrap", icon: FaBootstrap, color: "#7952B3" },
    ],
  },
  {
    title: "Backend Development",
    description: "Developing server-side applications and APIs.",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#68A063" },
      { name: "Express.js", icon: SiExpress, color: "#9CA3AF" },
      { name: "Socket.IO", icon: SiSocketdotio, color: "#9CA3AF" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#FB015B" },
    ],
  },
  {
    title: "Database",
    description: "Working with databases and application data.",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Tools and libraries used in development workflows.",
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#9CA3AF" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
    ],
  },
];

const Skill = () => {
  return (
    <section
      id="skills"
      // Pura section background aur text color dark mode ke liye update kiya
      className="bg-white dark:bg-[#111318] text-gray-900 dark:text-gray-100
      px-5 sm:px-8 md:px-16 lg:px-24 py-20 md:py-28
      overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p
            className="text-orange-500 font-semibold tracking-[0.25em]
          uppercase text-sm mb-4"
          >
            My Expertise
          </p>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl
          font-bold tracking-tight mb-5"
          >
            My Tech <span className="text-orange-500">Stack.</span>
          </h2>

          <p
            className="max-w-2xl text-gray-600 dark:text-gray-400
          text-base sm:text-lg leading-relaxed"
          >
            Technologies and tools I use to develop responsive websites,
            interactive applications, and real-time web experiences.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              // Group card ka background dark mode ke liye
              className="group bg-gray-50 dark:bg-[#1b1e26]
              border border-gray-200 dark:border-gray-800
              rounded-2xl p-6 sm:p-8
              hover:border-orange-400 dark:hover:border-orange-500
              hover:shadow-xl hover:shadow-orange-500/5
              transition-all duration-300"
            >
              {/* Category Heading */}
              <div className="mb-7">
                <h3
                  className="text-xl sm:text-2xl font-bold mb-2
                group-hover:text-orange-500 transition-colors"
                >
                  {group.title}
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {group.description}
                </p>
              </div>

              {/* Technology Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -5, scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-center justify-center
                      gap-3 min-h-[115px] p-4 rounded-xl
                      bg-white dark:bg-[#111318]
                      border border-gray-200 dark:border-gray-800
                      hover:border-orange-400 dark:hover:border-orange-500
                      transition-colors duration-300"
                    >
                      <Icon
                        className="text-3xl sm:text-4xl"
                        style={{ color: skill.color }}
                      />

                      <span
                        className="text-xs sm:text-sm
                      font-semibold text-center
                      text-gray-700 dark:text-gray-200"
                      >
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
            Always learning, building, and exploring new technologies.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skill;
