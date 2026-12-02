import { GraduationCap, Award, ExternalLink, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import { staggerContainer, fadeUp, viewportOptions } from '../hooks/useScrollAnimation'

export default function Education() {
  return (
    <SectionWrapper id="education">
      <SectionHeader eyebrow="Education & certifications" title="Academic background" />

      <motion.div
        className="space-y-5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Degree */}
        <motion.div
          variants={fadeUp}
          className="bg-navy-700 border border-navy-500/40 rounded-xl p-5 flex gap-4 items-start card-hover"
        >
          <div className="w-11 h-11 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
            <GraduationCap size={22} className="text-blue-400" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Bachelor of Technology</h3>
            <p className="text-sm text-slate-300 mt-0.5">
              Computer Science and Engineering (CSE)
            </p>
            <p className="text-sm text-blue-300 mt-0.5">
              Arjun College of Technology, Coimbatore, Tamil Nadu
            </p>
            <p className="text-xs text-slate-400 mt-0.5">October 2021 – March 2025</p>
            <span className="inline-block mt-2.5 text-xs bg-violet-500/10 border border-violet-500/25 text-violet-200 rounded-md px-2.5 py-1 font-medium">
              CGPA: 7.52
            </span>
          </div>
        </motion.div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Award size={15} className="text-amber-400" aria-hidden="true" />
            <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-widest">
              Certifications
            </h3>
          </div>

          <motion.div
            variants={fadeUp}
            className="bg-navy-700 border border-navy-500/40 rounded-xl p-5 card-hover"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h4 className="text-sm font-bold text-slate-100 leading-snug">
                  Full Stack Development with MERN Specialization
                </h4>
                <p className="text-sm text-amber-300 mt-0.5">NxtWave — CCBP 4.0 Intensive</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Industry-Ready Certificate of Specialization
                </p>
              </div>
              <a
                href="https://certificates.ccbp.in/intensive/irc?id=4MHXL2N47E"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Verify NxtWave MERN certificate"
                className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 border border-amber-500/30 hover:border-amber-400/50 rounded-lg px-3 py-1.5 transition-colors shrink-0"
              >
                <CheckCircle2 size={12} />
                Verify certificate <ExternalLink size={11} />
              </a>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-200 rounded-md px-2.5 py-1 font-medium">
                24+ Assignments &amp; Projects
              </span>
              <span className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-200 rounded-md px-2.5 py-1 font-medium">
                600+ Hours of Coding
              </span>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-400 border-t border-navy-500/40 pt-3">
              <span>Completed: November 28, 2025</span>
              <span>Certificate ID: 4MHXL2N47E</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
