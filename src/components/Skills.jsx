import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "React", level: 88 },
      { name: "Tailwind", level: 86 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 86 },
      { name: "Express", level: 83 },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 77 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", level: 89 },
      { name: "VS Code", level: 93 },
      { name: "Docker", level: 75 },
    ],
  },
];

const SkillCard = ({ group, index }) => {
  const [transform, setTransform] = useState("perspective(1200px) rotateX(0deg) rotateY(0deg)");

  const accent = useMemo(() => ["from-cyan-400", "from-blue-400", "from-sky-400", "from-indigo-400"][index % 4], [index]);

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 10;
    const rotateY = (px - 0.5) * 10;
    setTransform(`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform("perspective(1200px) rotateX(0deg) rotateY(0deg)")}
      style={{ transform }}
      className="glass-panel relative overflow-hidden p-5 transition duration-300 hover:shadow-glow"
    >
      <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${accent} to-transparent`} />
      <h4 className="mb-4 text-lg font-semibold text-cyan-100">{group.title}</h4>
      <div className="space-y-4">
        {group.skills.map((skill) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{skill.name}</span>
              <span className="text-white/70">{skill.level}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="section-wrap">
      <div className="mb-12 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Skills</p>
        <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Technical Stack</h3>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <SkillCard key={group.title} group={group} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
