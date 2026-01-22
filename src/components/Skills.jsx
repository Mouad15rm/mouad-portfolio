import { motion } from "framer-motion";

const skills = [
  "React","Laravel","Node.js","PHP",
  "JavaScript","MySQL","PostgreSQL","Git","Docker"
];

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-900 py-20">
      <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((s,i)=>(
          <motion.span
            key={s}
            initial={{opacity:0,y:20}}
            whileInView={{opacity:1,y:0}}
            transition={{delay:i*0.05}}
            className="bg-gray-800 px-5 py-3 rounded-lg"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
