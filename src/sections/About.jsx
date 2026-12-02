import { Briefcase, MapPin, GraduationCap, Code2 } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import useExperience from '../hooks/useExperience'
import { staggerContainer, fadeUp, viewportOptions } from '../hooks/useScrollAnimation'

const highlights = [
  {
    icon: Briefcase,
    label: 'Experience',
    getValue: (exp) => exp,
    sub: 'of professional experience',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/25',
  },
  {
    icon: Code2,
    label: 'Stack',
    value: 'MERN + AI',
    sub: 'React, Node.js, FastAPI, Groq',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/25',
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.Tech CSE',
    sub: 'CGPA 7.52 · 2025',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/25',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kurnool, AP',
    sub: 'Open to Hyderabad · Bengaluru',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/25',
  },
]

export default function About() {
  const exp = useExperience()

  return (
    <SectionWrapper id="about">
      <SectionHeader eyebrow="About me" title="Who I am" />

      <div className="grid lg:grid-cols-5 gap-10">
        {/* Bio text */}
        <div className="lg:col-span-3 space-y-4 text-slate-300 text-sm leading-relaxed">
          <p>
            I'm a Full Stack Developer currently working as an Associate Software
            Engineer at{' '}
            <span className="text-slate-100 font-medium">Speshway Solutions Private Limited</span>,
            contributing to web application development and AI-powered features.
          </p>
          <p>
            My core stack is the MERN stack — MongoDB, Express.js, React.js, and Node.js — with
            additional hands-on experience in Python, FastAPI, and Generative AI tooling
            including Groq API, Gemini API, and Ollama. I focus on writing clean, maintainable
            code and building UI that is both functional and accessible.
          </p>
          <p>
            I hold a Bachelor of Technology in Computer Science and Engineering from
            Arjun College of Technology (CGPA 7.52) and completed NxtWave's CCBP 4.0
            Intensive MERN Full Stack programme with 600+ hours of coding.
          </p>
          <p>
            Currently based in{' '}
            <span className="text-slate-100">Kurnool, Andhra Pradesh</span>.
            Open to Frontend Developer, React.js Developer, MERN Stack Developer,
            Full Stack Developer, Software Developer, and entry-level Generative AI roles
            in <span className="text-slate-100">Hyderabad</span> and{' '}
            <span className="text-slate-100">Bengaluru</span>.
            Open to relocation.
          </p>
        </div>

        {/* Stat cards */}
        <motion.div
          className="lg:col-span-2 grid grid-cols-2 gap-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {highlights.map(({ icon: Icon, label, value, getValue, sub, color, bg }) => {
            const display = getValue ? getValue(exp) : value
            return (
              <motion.div
                key={label}
                variants={fadeUp}
                className={`border rounded-xl p-4 ${bg}`}
              >
                <Icon size={16} className={`${color} mb-2`} aria-hidden="true" />
                <p className={`text-base font-bold ${color} leading-tight`}>
                  {display}
                </p>
                <p className="text-slate-400 text-xs mt-1 leading-snug">{sub}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
