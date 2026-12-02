import { Github, Linkedin, Mail, MapPin, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import { staggerContainer, fadeUp, viewportOptions } from '../hooks/useScrollAnimation'

const contacts = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'Kanamarlapudipk',
    href: 'https://github.com/Kanamarlapudipk',
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'pavan-kalyan-kana',
    href: 'https://www.linkedin.com/in/pavan-kalyan-kana/',
    external: true,
  },
  {
   icon: Mail,
   label: 'Email',
   value: 'pavankalyan.kana@gmail.com',
   href: 'https://mail.google.com/mail/?view=cm&fs=1&to=pavankalyan.kana@gmail.com',
   external: true,
  },
]

const roles = [
  'Frontend Developer',
  'React.js Developer',
  'MERN Stack Developer',
  'Full Stack Developer',
  'Software Developer',
  'Generative AI Developer (Entry Level)',
]

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <SectionHeader
        eyebrow="Get in touch"
        title="Let's connect"
        subtitle="Open to new opportunities — feel free to reach out via any channel below"
      />

      {/* Availability info */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
        className="bg-navy-700 border border-navy-500/40 rounded-xl p-5 mb-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <MapPin size={14} className="text-blue-400" aria-hidden="true" />
          <p className="text-slate-200 text-sm font-semibold">Location &amp; Preferences</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-slate-500 mb-1 text-[10px] uppercase tracking-wider font-semibold">
              Current location
            </p>
            <p className="text-slate-200">Kurnool, Andhra Pradesh, India</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1 text-[10px] uppercase tracking-wider font-semibold">
              Preferred locations
            </p>
            <p className="text-slate-200">Hyderabad &nbsp;·&nbsp; Bengaluru</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1 text-[10px] uppercase tracking-wider font-semibold">
              Open to relocation
            </p>
            <p className="text-green-400 font-semibold">Yes</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-navy-500/40">
          <p className="text-slate-500 mb-2.5 text-[10px] uppercase tracking-wider font-semibold">
            Roles I'm looking for
          </p>
          <div className="flex flex-wrap gap-2">
            {roles.map((r) => (
              <span
                key={r}
                className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-200 rounded-md px-2.5 py-1"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Contact cards */}
      <motion.div
        className="grid sm:grid-cols-3 gap-4 mb-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {contacts.map(({ icon: Icon, label, value, href, external }) => (
          <motion.a
            key={label}
            variants={fadeUp}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="bg-navy-700 border border-navy-500/40 rounded-xl p-5 flex flex-col items-center text-center card-hover group no-underline"
            aria-label={`${label}: ${value}`}
          >
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-3 group-hover:bg-blue-500/15 transition-colors">
              <Icon size={20} className="text-blue-400" aria-hidden="true" />
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">
              {label}
            </p>
            <p className="text-xs text-blue-200 font-medium break-all leading-snug">
              {value}
            </p>
          </motion.a>
        ))}
      </motion.div>

      {/* Resume download */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
        className="text-center"
      >
        <a
          href="/Pavan_Kalyan_Resume.pdf"
          download="Pavan_Kalyan_Resume.pdf"
          className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors duration-150"
          aria-label="Download Pavan Kalyan resume PDF"
        >
          <Download size={16} /> Download resume
        </a>
      </motion.div>
    </SectionWrapper>
  )
}
