import { motion } from "framer-motion";

const timeline = [
  {
    title: "Software Developer Intern",
    org: "Nova Labs",
    year: "2025",
    text: "Built reusable frontend modules and optimized API latency for dashboard workflows.",
  },
  {
    title: "Computer Science Degree",
    org: "Graphic Era Hill University",
    year: "2021 - 2025",
    text: "Focused on software engineering, distributed systems, and user-centered design.",
  },
  {
    title: "Hackathons & Achievements",
    org: "Global Events",
    year: "2023",
    text: "Finalist at two hackathons for AI-enabled productivity and fintech prototypes.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-wrap">
      <div className="mb-12 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Experience</p>
        <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Timeline</h3>
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-300/80 via-cyan-500/30 to-transparent md:left-1/2" />
        <div className="space-y-10">
          {timeline.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className={`relative md:w-1/2 ${idx % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"}`}
            >
              <span className="absolute left-4 top-5 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-glow md:left-auto md:right-0 md:translate-x-1/2" />
              <div className="glass-panel ml-10 p-5 md:ml-0">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">{item.year}</p>
                <h4 className="mt-2 text-xl font-semibold">{item.title}</h4>
                <p className="text-sm text-cyan-100/90">{item.org}</p>
                <p className="mt-2 text-sm text-white/75">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
