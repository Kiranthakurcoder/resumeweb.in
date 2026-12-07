import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiExpress,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiSocketdotio,
  SiRedux,
} from "react-icons/si";

import { motion } from "framer-motion";

const skills = [
  { icon: <FaHtml5 />, label: "HTML", color: "#E34F26" },
  { icon: <FaCss3Alt />, label: "CSS", color: "#1572B6" },
  { icon: <FaJsSquare />, label: "JavaScript", color: "#F7DF1E" },
  { icon: <FaReact />, label: "React", color: "#61DAFB" },
  { icon: <SiTailwindcss />, label: "Tailwind CSS", color: "#38BDF8" },
  { icon: <FaBootstrap />, label: "Bootstrap", color: "#7952B3" },
  { icon: <FaNodeJs />, label: "Node.js", color: "#3C873A" },
  { icon: <SiExpress />, label: "Express.js", color: "#555555" },
  { icon: <SiSocketdotio />, label: "Socket.IO", color: "#010101" },
  { icon: <SiMongodb />, label: "MongoDB", color: "#47A248" },
  { icon: <SiMysql />, label: "MySQL", color: "#4479A1" },
  { icon: <FaDatabase />, label: "Database", color: "#47A248" },
  { icon: <SiRedux />, label: "Redux Toolkit", color: "#764ABC" },
  { icon: <FaGitAlt />, label: "Git", color: "#F05032" },
  { icon: <FaGithub />, label: "GitHub", color: "#333333" },
];

const FullStackDeveloper = () => {
  return (
    <section className="w-full bg-gradient-to-r from-white via-pink-50 to-white dark:from-[#111318] dark:via-[#1b1e26] dark:to-[#111318] py-12 px-4 transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto text-center"
      >
        <motion.h2
          className="text-4xl font-extrabold text-[#a100f2] dark:text-[#c97df8] mb-4 transition-colors duration-300"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Full Stack Developer
        </motion.h2>

        <motion.p
          className="text-gray-700 dark:text-gray-300 text-lg mb-10 max-w-2xl mx-auto transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          I build scalable, secure, and beautiful web applications using modern
          frontend and backend technologies.
        </motion.p>

        <div className="flex flex-wrap justify-center gap-10 text-center">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.label}
              className="flex flex-col items-center space-y-2 group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.15 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Agar dark mode hai aur icon black color ka hai (jaise SocketIO ya GitHub), toh usko light karne ke liye ek trick lagayi hai */}
              <div
                className={`text-5xl transition-all duration-300 ${
                  ["#010101", "#333333", "#555555"].includes(skill.color)
                    ? "dark:invert"
                    : ""
                }`}
                style={{ color: skill.color }}
              >
                {skill.icon}
              </div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">
                {skill.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default FullStackDeveloper;
