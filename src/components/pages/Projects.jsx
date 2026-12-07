import React from "react";
import { FaExternalLinkAlt, FaGithub, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "WhatsApp (Real-Time Chat App)",
    description:
      "Full-stack real-time messaging application with authentication, instant messaging, image sharing, online status, typing indicators, message replies, and read receipts using React.js, Node.js, Express.js, Socket.IO, and MongoDB.",
    liveLink: "https://heyllo-livid.vercel.app/",
    github: "https://github.com/Kiranthakurcoder/chatapp-frontend",
    link: "/whatsApp",
    t: [
      "React.js",
      "Tailwind CSS",
      "API",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Cloudinary",
      "JWT Auth",
    ],
    accent: "from-green-500 to-emerald-600",
  },
  {
    title: "X (Twitter) Clone",
    description:
      "A full-stack social media platform inspired by X (Twitter), featuring tweets, likes, comments, profile customization, image sharing, and a sleek dark mode interface. Built with React.js, Redux, Express.js, and MongoDB.",
    liveLink: "https://my-x-eosin.vercel.app/",
    github: "https://github.com/Kiranthakurcoder/xweb",
    link: "/twitter",
    t: [
      "React.js",
      "Tailwind CSS",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Auth",
      "Dark Mode",
    ],
    accent: "from-sky-500 to-blue-600",
  },
  {
    title: "E-commerce",
    description:
      "Full-stack E-commerce app using React.js, Express.js, Redux, and React Router.",
    liveLink: "https://dulcet-chimera-a0098f.netlify.app/",
    github: "https://github.com/Kiranthakurcoder/E-commerce.com",
    link: "/ecommerce",
    t: ["React.js", "Redux", "API", "Tailwind CSS"],
    accent: "from-purple-500 to-pink-500",
  },
  {
    title: "Weather App",
    description:
      "Check real-time weather using OpenWeather API. Built with HTML, CSS, JS.",
    liveLink: "https://kiranthakurcoder.github.io/WeatherApp.com/",
    github: "https://github.com/Kiranthakurcoder/WeatherApp.com",
    link: "/weatherApp",
    t: ["HTML", "CSS", "API", "JavaScript"],
    accent: "from-cyan-500 to-teal-500",
  },
  {
    title: "Stone Paper Scissors",
    description:
      "A classic game recreated with clean UI and responsive design.",
    liveLink: "https://kiranthakurcoder.github.io/stone-paper-scissors/",
    github: "https://github.com/Kiranthakurcoder/stone-paper-scissors",
    link: "/stonePaperScissors",
    t: ["HTML", "CSS", "JavaScript"],
    accent: "from-orange-500 to-red-500",
  },
  {
    title: "Tic Tac Toe Game",
    description:
      "A simple and fun Tic Tac Toe game built using HTML, CSS, and JavaScript.",
    liveLink: "https://kiranthakurcoder.github.io/Tic-Tac-Toe.in/",
    github: "https://github.com/Kiranthakurcoder/Tic-Tac-Toe.in",
    link: "/ticTacToe",
    t: ["HTML", "CSS", "JavaScript"],
    accent: "from-indigo-500 to-violet-600",
  },
  {
    title: "ToDo List",
    description: "A To-Do app with task add, delete, and complete features.",
    liveLink: "https://kiranthakurcoder.github.io/Todo-List/",
    github: "https://github.com/Kiranthakurcoder/Todo-List",
    link: "/todoList",
    t: ["React", "Tailwind CSS", "LocalStorage"],
    accent: "from-emerald-500 to-green-600",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      // Dark mode background
      className="py-20 px-6 bg-gradient-to-br from-white via-orange-50 to-white dark:from-[#111318] dark:via-[#1b1e26] dark:to-[#111318] transition-colors duration-300"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-gray-100 transition-colors duration-300"
        >
          My <span className="text-orange-500">Projects</span>
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-orange-400 to-pink-500 mx-auto mt-3 rounded-full"
        />
        <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto transition-colors duration-300">
          A collection of things I've built — from full-stack apps to fun
          mini-games.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            // Card Background dark mode ready
            className="group relative bg-white dark:bg-[#1b1e26] rounded-2xl shadow-md dark:shadow-gray-900/50 hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-800"
          >
            {/* Top gradient bar */}
            <div
              className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`}
            />

            <div className="p-6">
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-orange-500 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 min-h-[60px] transition-colors">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.t?.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-[#242832] text-gray-700 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-orange-500/20 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4 flex items-center justify-between">
                {/* Live + GitHub icons */}
                <div className="flex items-center gap-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                  >
                    <FaExternalLinkAlt className="text-xs" /> Live
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                  >
                    <FaGithub /> Code
                  </a>
                </div>

                {/* View Details */}
                <Link
                  to={project.link}
                  className="flex items-center gap-1 text-sm font-semibold text-orange-500 dark:text-orange-400 hover:gap-2 transition-all"
                >
                  Details <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </div>

            {/* Hover glow effect */}
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-br ${project.accent} pointer-events-none`}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
