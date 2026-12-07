import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaCheckCircle, FaBolt, FaLock, FaComments } from "react-icons/fa";

// Apne screenshots ke naam yahan update karna
import shop1 from "../assets/wh1.png";
import shop2 from "../assets/wh2.png";
import shop3 from "../assets/wh3.png";

const WhatsApp = () => {
  const navigate = useNavigate();

  const project = {
    title: "Hello (WhatsApp Clone)",
    subtitle: "Real-Time Full-Stack Chat Application",
    description:
      "A highly scalable, real-time messaging application inspired by WhatsApp. Built using the MERN stack and Socket.IO for instant communication. It features one-on-one messaging, online/offline status, typing indicators, and read receipts. The UI is designed to be clean, responsive, and easy to use across all devices.",
    features: [
      "Real-time messaging with Socket.IO",
      "User Authentication & Secure Login",
      "Online/Offline User Status",
      "Typing Indicators & Read Receipts",
      "Image and File Sharing Support",
      "Fully Responsive & Modern UI Design",
    ],
    techStack: [
      "React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Tailwind CSS"
    ],
    liveLink: "https://heyllo-livid.vercel.app/", 
    githubLink: "https://github.com/Kiranthakurcoder/chatapp-frontend", 
    screenshots: [shop1, shop2, shop3], 
  };

  return (
    <main className="min-h-screen bg-[#fafafa] dark:bg-[#111318] py-10 px-4 sm:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Decorative Blur */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-300/20 dark:bg-orange-500/10 rounded-full blur-3xl -z-10 transition-colors duration-300" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-300/20 dark:bg-yellow-500/10 rounded-full blur-3xl -z-10 transition-colors duration-300" />

      <div className="max-w-6xl mx-auto">
        
        {/* Header with Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 font-semibold transition-all duration-300"
          >
            <div className="p-2.5 rounded-full bg-white dark:bg-[#1b1e26] shadow-sm border border-gray-200 dark:border-gray-800 group-hover:border-orange-300 dark:group-hover:border-orange-700 group-hover:bg-orange-50 dark:group-hover:bg-orange-500/10 transition-all">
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
          <div className="relative p-8 md:p-14 bg-gradient-to-br from-orange-50 via-white to-yellow-50 dark:from-[#1b1e26] dark:via-[#111318] dark:to-[#1b1e26] border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
              
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
                    Open Source
                  </span>
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 text-xs font-bold uppercase tracking-wider rounded-full transition-colors">
                    Full Stack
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
                    className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    <FaExternalLinkAlt /> Live Preview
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 h-64 md:h-[450px] rounded-2xl overflow-hidden group shadow-sm relative">
                <img
                  src={project.screenshots[0]}
                  alt="Main Screenshot"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="flex flex-col gap-4 h-64 md:h-[450px]">
                {project.screenshots.slice(1, 3).map((img, idx) => (
                  <div key={idx} className="h-1/2 rounded-2xl overflow-hidden group shadow-sm relative">
                    <img
                      src={img}
                      alt={`Screenshot ${idx + 2}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-14 grid lg:grid-cols-3 gap-12 bg-white dark:bg-[#1b1e26] transition-colors duration-300">
            
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center text-sm transition-colors">01</span>
                  Project Overview
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg transition-colors">
                  {project.description}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center text-sm transition-colors">02</span>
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
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0 text-lg" />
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
                    <div className="p-2 bg-white/10 rounded-lg"><FaBolt className="text-yellow-400" /></div>
                    <p className="text-sm text-gray-300">Lightning Fast Performance</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><FaLock className="text-green-400" /></div>
                    <p className="text-sm text-gray-300">Secure Authentication</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><FaComments className="text-blue-400" /></div>
                    <p className="text-sm text-gray-300">Real-time Communication</p>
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

export default WhatsApp;