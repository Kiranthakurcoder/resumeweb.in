import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaCheckCircle, FaGamepad, FaSyncAlt, FaMousePointer } from "react-icons/fa";

// Apne screenshots ke naam yahan update karna
import tik1 from "../assets/tik1.png";
import tik2 from "../assets/tik2.png";

const TicTacToe = () => {
  const navigate = useNavigate();

  const project = {
    title: "Tic Tac Toe Game",
    subtitle: "Fun 2-player game using HTML, CSS, and JavaScript",
    description:
      "This Tic Tac Toe game is built with pure HTML, CSS, and JavaScript. It allows two players to play turn-by-turn with instant win/draw detection. It features a responsive layout and attractive UI animations for user interactions.",
    features: [
      "Two-player mode with instant win/draw logic",
      "Dynamic turn indicator",
      "Simple and clean UI",
      "Fully responsive design",
      "Restart game functionality",
    ],
    techStack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://kiranthakurcoder.github.io/Tic-Tac-Toe.in/",
    githubLink: "https://github.com/Kiranthakurcoder/Tic-Tac-Toe.in",
    screenshots: [tik1, tik2],
  };

  return (
    <main className="min-h-screen bg-[#fafafa] dark:bg-[#111318] py-10 px-4 sm:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Decorative Blur */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-300/20 dark:bg-yellow-500/10 rounded-full blur-3xl -z-10 transition-colors duration-300" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-orange-300/20 dark:bg-orange-500/10 rounded-full blur-3xl -z-10 transition-colors duration-300" />

      <div className="max-w-6xl mx-auto">
        
        {/* Header with Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 font-semibold transition-all duration-300"
          >
            <div className="p-2.5 rounded-full bg-white dark:bg-[#1b1e26] shadow-sm border border-gray-200 dark:border-gray-800 group-hover:border-yellow-300 dark:group-hover:border-yellow-700 group-hover:bg-yellow-50 dark:group-hover:bg-yellow-500/10 transition-all">
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            </div>
            Back to Projects
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-white/80 dark:bg-[#1b1e26]/80 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] border border-white dark:border-gray-800 overflow-hidden transition-colors duration-300"
        >
          {/* Premium Header Section */}
          <div className="relative p-8 md:p-14 bg-gradient-to-br from-yellow-50 via-white to-orange-50 dark:from-[#1b1e26] dark:via-[#111318] dark:to-[#1b1e26] border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
              
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
                    Mini Game
                  </span>
                  <span className="px-3 py-1 bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
                    Vanilla JS
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight text-gray-900 dark:text-white leading-tight transition-colors">
                  {project.title}
                </h1>
                <h2 className="text-lg md:text-2xl text-gray-500 dark:text-gray-400 font-medium mb-6 transition-colors">
                  {project.subtitle}
                </h2>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mt-8">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaExternalLinkAlt /> Play Now
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-gray-900/20 dark:shadow-white/10 hover:shadow-gray-900/40 dark:hover:shadow-white/20 hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaGithub className="text-xl" /> Source Code
                  </a>
                </div>
              </div>

              {/* Tech Stack Floating Card */}
              <div className="bg-white/60 dark:bg-[#111318]/80 backdrop-blur-md p-6 rounded-3xl border border-white dark:border-gray-800 shadow-xl min-w-[280px] transition-colors duration-300">
                <h3 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">Built With</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-white dark:bg-[#242832] text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 shadow-sm cursor-default transition-colors duration-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Image Gallery Section */}
          <div className="p-6 md:p-10 bg-gray-50/50 dark:bg-[#111318]/50 transition-colors duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.screenshots.map((img, idx) => (
                <div key={idx} className="h-64 md:h-[400px] rounded-2xl overflow-hidden group shadow-sm relative">
                  <img
                    src={img}
                    alt={`Screenshot ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-14 grid lg:grid-cols-3 gap-12 bg-white dark:bg-[#1b1e26] transition-colors duration-300">
            
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 flex items-center justify-center text-sm transition-colors">01</span>
                  Project Overview
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg transition-colors">
                  {project.description}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 flex items-center justify-center text-sm transition-colors">02</span>
                  Key Features
                </h3>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((feature, i) => (
                    <motion.li 
                      key={i} 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-[#111318] p-3 rounded-xl border border-gray-100 dark:border-gray-800 transition-colors duration-300"
                    >
                      <FaCheckCircle className="text-yellow-500 mt-1 flex-shrink-0 text-lg" />
                      <span className="font-medium text-sm">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar Highlights */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-900 to-black dark:from-[#111318] dark:to-black p-6 rounded-3xl text-white shadow-xl border border-transparent dark:border-gray-800 transition-colors duration-300">
                <h4 className="text-lg font-bold mb-4">Highlights</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><FaGamepad className="text-yellow-400" /></div>
                    <p className="text-sm text-gray-300">2-Player Mode</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><FaMousePointer className="text-blue-400" /></div>
                    <p className="text-sm text-gray-300">Instant Win/Draw Logic</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><FaSyncAlt className="text-green-400" /></div>
                    <p className="text-sm text-gray-300">Quick Restart</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default TicTacToe;