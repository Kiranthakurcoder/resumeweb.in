import React, { useState } from "react";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const contactCards = [
  {
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    value: "+91 99120 18462",
    href: "https://wa.me/919912018462?text=Hi%20Kiran%2C%20I%20found%20your%20portfolio!",
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-500/10",
    border: "hover:border-green-400",
  },
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "kiranthakur1407@gmail.com",
    href: "mailto:kiranthakur1407@gmail.com?subject=Hello%20Kiran",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    border: "hover:border-blue-400",
  },
  {
    icon: <FaPhoneAlt />,
    label: "Call",
    value: "+91 99120 18462",
    href: "tel:+919912018462",
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-500/10",
    border: "hover:border-orange-400",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Location",
    value: "Hyderabad, India",
    href: "https://maps.google.com/?q=Hyderabad",
    color: "text-pink-500",
    bg: "bg-pink-50 dark:bg-pink-500/10",
    border: "hover:border-pink-400",
  },
];

const socials = [
  {
    icon: <FaGithub />,
    href: "https://github.com/kiranthakurcoder",
    label: "GitHub",
  },
  {
    icon: <FaXTwitter />,
    href: "https://twitter.com/your_username",
    label: "Twitter",
  },
  {
    icon: <FaLinkedin />,
    href: "https://linkedin.com/in/your_username",
    label: "LinkedIn",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`New Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );

    window.location.href = `mailto:kiranthakur1407@gmail.com?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      message:
        "Opening your email app... Please send the email to complete! 🚀",
    });

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Dark mode background add kiya */}
      <main className="min-h-screen bg-gradient-to-b from-white via-orange-50/30 to-white dark:from-[#111318] dark:via-[#1b1e26] dark:to-[#111318] text-gray-800 dark:text-gray-100 px-5 sm:px-8 md:px-16 lg:px-24 py-24 transition-colors duration-300">
        {/* Heading */}
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Available for work
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
            Let's <span className="text-orange-500">Talk.</span>
          </h1>

          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Have a project in mind or just want to say hi? I'm always open to
            new opportunities, collaborations, and conversations.
          </p>
        </motion.section>

        {/* Contact Cards */}
        <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {contactCards.map((card, i) => (
            <motion.a
              key={card.label}
              href={card.href}
              target={card.label === "Location" ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`group bg-white dark:bg-[#1b1e26] border border-gray-200 dark:border-gray-800 ${card.border} rounded-2xl p-5 flex flex-col items-start gap-3 transition-all duration-300 shadow-sm dark:shadow-gray-900/50 hover:shadow-lg`}
            >
              <div
                className={`${card.bg} ${card.color} w-12 h-12 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300`}
              >
                {card.icon}
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-semibold mb-1">
                  {card.label}
                </p>
                <p className="font-semibold text-sm text-gray-800 dark:text-gray-200 break-all">
                  {card.value}
                </p>
              </div>
            </motion.a>
          ))}
        </section>

        {/* Form Section */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-5 text-gray-900 dark:text-white">
              Send a <span className="text-orange-500">Message</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-6">
              Prefer writing? Fill the form and I'll get back to you within 24
              hours. Or reach out directly via WhatsApp or email — I usually
              reply faster there. 😊
            </p>

            {/* Socials */}
            <div className="mb-8">
              <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 font-semibold mb-3">
                Find me on
              </p>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl bg-gray-50 dark:bg-[#1b1e26] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-lg text-gray-700 dark:text-gray-300 hover:bg-orange-500 dark:hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick note card */}
            <div className="bg-gray-50 dark:bg-[#1b1e26] border border-gray-200 dark:border-gray-800 rounded-2xl p-5">
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-7">
                💡{" "}
                <strong className="text-gray-900 dark:text-white">Tip:</strong>{" "}
                For urgent queries, WhatsApp is the fastest way to reach me. I
                typically respond within a few hours.
              </p>
            </div>
          </motion.div>

          {/* Right side — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form
              className="flex flex-col gap-5 bg-white dark:bg-[#1b1e26] border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm"
              onSubmit={handleSubmit}
            >
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full p-3.5 bg-gray-50 dark:bg-[#111318] border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full p-3.5 bg-gray-50 dark:bg-[#111318] border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="5"
                  className="w-full p-3.5 bg-gray-50 dark:bg-[#111318] border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition resize-none"
                  required
                ></textarea>
              </div>

              {/* Status message */}
              {status.message && (
                <div
                  className={`flex items-center gap-2 text-sm font-medium p-3 rounded-lg ${
                    status.type === "success"
                      ? "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400"
                      : "bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400"
                  }`}
                >
                  {status.type === "success" ? (
                    <FaCheckCircle />
                  ) : (
                    <FaExclamationCircle />
                  )}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold py-3.5 px-6 rounded-lg transition-all duration-300 hover:scale-[1.02]"
              >
                Send Message <FaPaperPlane className="text-sm" />
              </button>
            </form>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
