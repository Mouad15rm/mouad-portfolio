import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full bg-black/70 backdrop-blur z-50"
    >
      <div className="max-w-6xl mx-auto flex justify-between p-4">
        <span className="font-bold text-lg">Mouaad</span>
        <div className="space-x-6 text-sm">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#skills" className="hover:text-primary">Skills</a>
          <a href="#projects" className="hover:text-primary">Projects</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </div>
      </div>
    </motion.nav>
  );
}
