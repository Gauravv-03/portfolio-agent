import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const projects = [
  {
    title: "Real-time Chat App",
    desc: "Secure websocket-based chat with live presence, typing indicators, and private rooms.",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80",
    stack: ["React", "Node.js", "Socket.io", "MongoDB"],
  },
  {
    title: "Weather Dashboard",
    desc: "Location-aware dashboard with dynamic weather maps and forecasting insights.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1200&q=80",
    stack: ["React", "Tailwind", "REST API"],
  },
  {
    title: "Blog Platform",
    desc: "Content platform featuring markdown editor, draft workflows, and SEO optimization.",
    image:
      "https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80",
    stack: ["React", "Express", "MySQL"],
  },
  {
    title: "E-commerce UI",
    desc: "High-conversion shopping interface with immersive product discovery and motion UX.",
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
    stack: ["React", "Framer Motion", "Tailwind"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-wrap">
      <div className="mb-10 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Projects</p>
        <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Featured Work</h3>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={24}
        loop
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
        }}
      >
        {projects.map((project, idx) => (
          <SwiperSlide key={project.title} className="pb-12">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="glass-panel group relative h-full overflow-hidden p-4"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-transparent to-blue-500/20 opacity-0 transition group-hover:opacity-100" />
              <img
                src={project.image}
                alt={project.title}
                className="h-52 w-full rounded-xl border border-white/15 object-cover"
              />
              <div className="relative mt-5 space-y-4">
                <h4 className="text-xl font-semibold">{project.title}</h4>
                <p className="text-sm text-white/75">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-200/25 bg-cyan-300/10 px-3 py-1 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:scale-105"
                  >
                    Live Demo
                  </a>
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/30 px-4 py-2 text-sm transition hover:border-cyan-300"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Projects;
