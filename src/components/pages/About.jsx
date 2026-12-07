import React from "react";
import Footer from "../Footer";
import { motion } from "framer-motion";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Git",
  "GitHub",
  "Socket.IO",
  "Redux Toolkit",
];

const projects = [
  {
    number: "01",
    title: "Real-Time Chat Application",
    subtitle: "WhatsApp-Like Application",
    description:
      "Developed a real-time messaging application using React.js, Node.js, Express.js, MongoDB and Socket.IO. Implemented features like instant messaging, online status, typing indicators, message editing, deletion, and read receipts.",
    technologies: ["React.js", "Node.js", "MongoDB", "Socket.IO"],
  },
  {
    number: "02",
    title: "X (Twitter) Clone",
    subtitle: "Social Media Application",
    description:
      "Built a Twitter-inspired social media application with user authentication, posting tweets, commenting, and interactive frontend functionality using modern web technologies.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    number: "03",
    title: "E-Commerce Website",
    subtitle: "Full-Stack Shopping Application",
    description:
      "Created an e-commerce application with product listings, product details, shopping cart functionality, state management, API integration, and backend connectivity.",
    technologies: ["React.js", "Redux Toolkit", "Express.js", "MongoDB"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <>
      {/* Background aur base text color fix kiya dark mode ke liye */}
      <main className="min-h-screen bg-white dark:bg-[#111318] text-gray-800 dark:text-gray-100 px-5 sm:px-8 md:px-16 lg:px-24 py-24 transition-colors duration-300">
        {/* Hero Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto mb-20"
        >
          <motion.p
            variants={itemVariants}
            className="text-orange-500 font-semibold tracking-[0.25em] uppercase text-sm mb-4"
          >
            Get To Know Me
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6"
          >
            About <span className="text-orange-500">Me.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-3xl text-lg md:text-xl leading-relaxed text-gray-600 dark:text-gray-400"
          >
            I'm{" "}
            <strong className="text-gray-900 dark:text-white">
              Kiran Thakur
            </strong>
            , a passionate Frontend Developer with Full-Stack Development
            skills. I enjoy transforming ideas into interactive, responsive, and
            user-friendly web applications. My focus is on writing clean code,
            solving problems, and continuously improving my development skills.
          </motion.p>
        </motion.section>

        {/* About & Journey */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              My <span className="text-orange-500">Journey</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-5">
              My journey in web development started with HTML, CSS, and
              JavaScript. As I explored more, I developed an interest in
              React.js and modern frontend development.
            </p>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-5">
              Gradually, I expanded my knowledge into backend technologies like
              Node.js, Express.js, and MongoDB. This helped me understand how
              frontend and backend applications work together.
            </p>

            <p className="text-gray-600 dark:text-gray-400 leading-8">
              I believe in learning by building real projects. Every project
              gives me an opportunity to improve my coding skills, understand
              practical challenges, and create better user experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-gray-50 dark:bg-[#1b1e26] border border-gray-200 dark:border-gray-800 rounded-2xl p-7 md:p-9"
          >
            {/* Yahan se text-amber-50 hata diya, ab dark mode mein white dikhega aur light mode mein black */}
            <h2 className="text-2xl font-bold mb-6">
              What I <span className="text-orange-500">Do</span>
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2">Frontend Development</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-7">
                  Building responsive user interfaces and interactive web
                  experiences using React.js, JavaScript, Tailwind CSS, and
                  Bootstrap.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Backend Development</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-7">
                  Working with Node.js, Express.js, MongoDB, REST APIs, and
                  authentication to build application functionality.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">
                  Real-Time Applications
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-7">
                  Building real-time features such as messaging, typing
                  indicators, online status, and live communication using
                  Socket.IO.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section className="max-w-6xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-orange-500 uppercase tracking-widest text-sm font-semibold mb-3">
              My Technical Skills
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Technologies I <span className="text-orange-500">Use.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {skills.map((skill) => (
              <motion.span
                key={skill}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.04 }}
                // Yahan se text-amber-50 hata diya
                className="px-5 py-3 rounded-xl bg-gray-100 dark:bg-[#1b1e26] border border-gray-200 dark:border-gray-800 text-sm sm:text-base font-medium hover:border-orange-400 hover:text-orange-500 transition-colors duration-300"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </section>

        {/* Projects Section */}
        <section className="max-w-6xl mx-auto mb-24">
          <div className="mb-10">
            <p className="text-orange-500 uppercase tracking-widest text-sm font-semibold mb-3">
              My Work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Featured <span className="text-orange-500">Projects.</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl">
              Here are some of the major applications I have developed while
              learning and exploring web development.
            </p>
          </div>

          <div className="grid gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="group bg-gray-50 dark:bg-[#1b1e26] border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-8 hover:border-orange-400 transition-colors duration-300"
              >
                {/* Yahan se text-amber-50 hata diya */}
                <div className="flex flex-col sm:flex-row gap-5">
                  <span className="text-4xl font-bold text-orange-500/40">
                    {project.number}
                  </span>

                  <div className="flex-1">
                    <p className="text-orange-500 text-sm font-semibold mb-2">
                      {project.subtitle}
                    </p>
                    <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-7 mb-5">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs sm:text-sm px-3 py-2 rounded-lg bg-white dark:bg-[#242832] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Closing Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto bg-orange-50 dark:bg-[#1b1e26] border border-orange-100 dark:border-gray-800 rounded-3xl p-8 md:p-12 text-center"
        >
          {/* Yahan se text-amber-50 hata diya */}
          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Let's Build Something{" "}
            <span className="text-orange-500">Great.</span>
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-8 mb-8">
            I'm actively looking for opportunities as a Frontend Developer or
            Junior Full-Stack Developer where I can contribute my skills, learn
            from experienced developers, and grow professionally.
          </p>

          <a
            href="/contact"
            className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 transition duration-300"
          >
            Let's Connect
          </a>
        </motion.section>
      </main>

      <Footer />
    </>
  );
};

export default About;
