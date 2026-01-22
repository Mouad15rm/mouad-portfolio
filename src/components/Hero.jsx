import { motion } from "framer-motion";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl grid md:grid-cols-2 gap-10 items-center">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-bold mb-4">
            NOURES-SADAT Mouaad
          </h1>
          <h2 className="text-primary text-xl mb-4">
            Full-Stack Developer
          </h2>
          <p className="text-gray-400 mb-6">
            Technicien spécialisé en développement full-stack,
            passionné par React, Laravel et Node.js.
          </p>

          <div className="flex gap-5 text-2xl">
            <a href="https://www.linkedin.com/in/mouaad-nour-4354852b8" target="_blank"><FaLinkedin /></a>
            <a href="https://www.instagram.com/mouad.nr15" target="_blank"><FaInstagram /></a>
            <a href="https://github.com" target="_blank"><FaGithub /></a>
          </div>
        </motion.div>

        <motion.img
          src={profile}
          className="w-64 h-64 rounded-full object-cover border-4 border-primary mx-auto"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        />
      </div>
    </section>
  );
}
