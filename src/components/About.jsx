import { motion } from "framer-motion";
import profileImage from "../../Img/fdecdbbb-9606-4ac9-9301-b2ea540958d0.jpg";

const About = () => {
  return (
    <section id="about" className="section-wrap">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="glass-panel grid gap-8 p-6 md:grid-cols-[240px_1fr] md:p-10"
      >
        <img
          src={profileImage}
          alt="Developer"
          className="h-64 w-full rounded-2xl border border-white/20 object-cover"
        />
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">About Me</p>
          <h3 className="font-display text-3xl font-bold">Crafting Product Experiences That Scale</h3>
          <p className="text-white/80">
            I am a developer focused on building fast, reliable, and visually rich products. I
            blend frontend interaction design with backend systems to deliver applications that feel
            premium and perform under real-world conditions.
          </p>
          <p className="text-white/70">
            3+ years of project experience, strong ownership mindset, and a habit of shipping clean
            architecture with measurable impact.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
