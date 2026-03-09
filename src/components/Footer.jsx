import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="relative z-10 mt-16 border-t border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-sky-500/10">
      <div className="section-wrap flex flex-col items-center justify-between gap-5 py-10 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-white/70">© {new Date().getFullYear()} Alex Carter. All rights reserved.</p>
        <p className="text-sm text-cyan-100">Built with React & Tailwind</p>
        <div className="flex gap-3">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-white/70 hover:text-cyan-300">
            <FiGithub size={17} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="text-white/70 hover:text-cyan-300">
            <FiLinkedin size={17} />
          </a>
          <a href="mailto:hello@example.com" className="text-white/70 hover:text-cyan-300">
            <FiMail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
