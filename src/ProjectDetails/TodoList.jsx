import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import todo1 from "../assets/todo1.png";
import todo2 from "../assets/todo2.png";

const TodoList = () => {
  const navigate = useNavigate();

  const project = {
    title: "To-Do List App",
    subtitle: "Task Management App built using React.js and Local Storage",
    description:
      "This To-Do List app is built with React.js and Tailwind CSS. It helps users manage daily tasks — add, delete, and mark tasks as completed — with real-time updates using React state. The app stores tasks in the browser’s Local Storage, ensuring that data stays saved even after refreshing the page.",
    features: [
      "Add, delete, and mark tasks as completed",
      "Data persistence using Local Storage",
      "Built with React components and useState hook",
      "Responsive UI with Tailwind CSS",
      "Instant updates without reload",
    ],
    techStack: ["React.js", "Tailwind CSS", "JavaScript", "Local Storage"],
    liveLink: "https://kiranthakurcoder.github.io/Todo-List/",
    githubLink: "https://github.com/Kiranthakurcoder/Todo-List",
    screenshots: [todo1, todo2],
  };

  return (
    <section className="min-h-screen bg-white py-10 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Back button */}
       

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white overflow-hidden  "
        >
          {/* Screenshots */}
          <div className="flex overflow-x-auto scrollbar-hide">
            {project.screenshots.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Todo app screenshot ${i + 1}`}
                className="h-64 w-full md:w-1/2 object-cover flex-shrink-0"
              />
            ))}
          </div>

          {/* Content */}
          <div className="p-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-green-500 to-lime-500 bg-clip-text text-transparent">
              {project.title}
            </h1>
            <h2 className="text-lg text-gray-500 mb-5">{project.subtitle}</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{project.description}</p>

            <h3 className="font-semibold text-gray-800 mb-2">✨ Features:</h3>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
              {project.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>

            <h3 className="font-semibold text-gray-800 mb-2">🛠 Tech Stack:</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((t, i) => (
                <span
                  key={i}
                  className="bg-gradient-to-r from-green-200 to-lime-200 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition font-semibold"
              >
                ✅ Live Demo
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-6 py-2 rounded-xl hover:bg-black transition font-semibold"
              >
                💻 View Code
              </a>
            </div>
          </div>
        </motion.div>
      </div>
       <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-green-600 font-semibold mb-6 transition"
        >
          ← Back
        </button> 
    </section>
  );
};

export default TodoList;
