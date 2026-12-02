import { motion } from 'framer-motion'
import { Download, ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import profilePhoto from '../assets/profile.jpg'

export default function Hero() {
  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-5 pt-14 border-b border-navy-500/50"
    >
      <div className="max-w-5xl mx-auto w-full py-10 flex flex-col items-center text-center">

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-blink" aria-hidden="true" />
          <span className="text-blue-300 text-xs font-medium tracking-wide">
            Open to new opportunities
          </span>
        </motion.div>

        {/* Profile photo — replace src/assets/profile.jpg to update */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mb-6"
        >
          <div className="w-32 h-32 rounded-full ring-2 ring-blue-500/50 ring-offset-4 ring-offset-navy-900 overflow-hidden">
            <img
              src={profilePhoto}
              alt="Pavan Kalyan Kanamarlapudi — Full Stack Developer"
              className="w-full h-full object-cover object-top scale-110"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-50 leading-tight tracking-tight mb-3"
        >
          Pavan Kalyan
          <br />
          <span className="text-gradient">Kanamarlapudi</span>
        </motion.h1>

        {/* Role line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-slate-300 text-base sm:text-lg font-medium mb-4 tracking-wide"
        >
          Full Stack Developer&nbsp;&nbsp;·&nbsp;&nbsp;MERN Stack&nbsp;&nbsp;·&nbsp;&nbsp;Generative AI
        </motion.p>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="text-slate-400 text-sm sm:text-base max-w-lg leading-relaxed mb-7"
        >
          Associate Software Engineer at Speshway Solutions, developing web applications
          and AI-powered features. Based in Kurnool, open to opportunities in Hyderabad
          and Bengaluru. Open to relocation.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.46 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          <button
            onClick={() => scrollTo('#projects')}
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors duration-150"
          >
            View projects <ArrowRight size={15} />
          </button>
          <a
            href="/Pavan_Kalyan_Resume.pdf"
            download="Pavan_Kalyan_Resume.pdf"
            className="inline-flex items-center gap-2 text-slate-200 hover:text-white border border-slate-600 hover:border-slate-400 font-medium text-sm px-5 py-2.5 rounded-lg transition-all duration-150"
          >
            <Download size={15} /> Download resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.54 }}
          className="flex items-center gap-6"
        >
          <a
            href="https://github.com/Kanamarlapudipk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm transition-colors"
          >
            <Github size={18} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <span className="text-slate-700" aria-hidden="true">|</span>
          <a
            href="https://www.linkedin.com/in/pavan-kalyan-kana/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm transition-colors"
          >
            <Linkedin size={18} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <span className="text-slate-700" aria-hidden="true">|</span>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=pavankalyan.kana@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Compose email in Gmail"
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm transition-colors"
          >
            <Mail size={18} />
            <span className="hidden sm:inline">Email</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
