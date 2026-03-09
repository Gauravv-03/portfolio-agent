import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const Contact = () => {
  return (
    <section id="contact" className="section-wrap">
      <div className="mb-12 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Contact</p>
        <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Let&apos;s Build Something Great</h3>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel mx-auto max-w-3xl p-6 sm:p-10"
      >
        <form className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Name"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 outline-none placeholder:text-white/50 focus:border-cyan-300"
            />
            <input
              type="email"
              placeholder="Email"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 outline-none placeholder:text-white/50 focus:border-cyan-300"
            />
          </div>
          <textarea
            rows="5"
            placeholder="Message"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 outline-none placeholder:text-white/50 focus:border-cyan-300"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-xl bg-gradient-to-r from-cyan-300 to-blue-500 px-6 py-3 font-semibold text-slate-900"
            type="button"
          >
            Send Message
          </motion.button>
        </form>

        <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="glass-panel rounded-full p-3 text-cyan-100 hover:text-cyan-300"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="glass-panel rounded-full p-3 text-cyan-100 hover:text-cyan-300"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="mailto:hello@example.com"
            className="glass-panel rounded-full p-3 text-cyan-100 hover:text-cyan-300"
          >
            <FiMail size={18} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
