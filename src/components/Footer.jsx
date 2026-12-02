import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-800 border-t border-navy-500/50 py-8 px-5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <p className="text-slate-100 font-semibold text-sm">
            Pavan Kalyan Kanamarlapudi
          </p>
          <p className="text-slate-400 text-sm mt-0.5">
            Full Stack Developer · MERN Stack · Generative AI
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Kanamarlapudipk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/pavan-kalyan-kana/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=pavankalyan.kana@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Mail size={20} />
          </a>
        </div>
        <p className="text-slate-500 text-sm">
          Built with React · Vite · Tailwind · Framer Motion
        </p>
      </div>
    </footer>
  )
}
