import { Building2, Calendar, ChevronRight, AlertCircle, GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import { fadeUp, viewportOptions } from '../hooks/useScrollAnimation'

function Badge({ children, variant = 'blue' }) {
  const styles = {
    blue: 'bg-blue-500/12 border-blue-500/25 text-blue-200',
    amber: 'bg-amber-500/12 border-amber-500/25 text-amber-200',
    violet: 'bg-violet-500/12 border-violet-500/25 text-violet-200',
  }
  return (
    <span className={`text-[10px] font-semibold border rounded px-2 py-0.5 ${styles[variant]}`}>
      {children}
    </span>
  )
}

function BulletList({ items }) {
  return (
    <ul className="space-y-1.5 mt-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-sm text-slate-300 leading-relaxed">
          <ChevronRight size={13} className="text-blue-400 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function ProjectBlock({ name, tech, bullets, status, statusVariant, description, myContribLabel, disclaimer, borderColor = 'border-blue-500/40' }) {
  return (
    <div className={`bg-navy-800/60 border-l-2 ${borderColor} rounded-r-lg p-4 mt-3`}>
      <div className="flex items-center gap-2 flex-wrap mb-1">
        <span className="text-sm font-semibold text-slate-100">{name}</span>
        {status && <Badge variant={statusVariant || 'blue'}>{status}</Badge>}
      </div>
      {tech && <p className="text-xs text-slate-400 mb-2">{tech}</p>}
      {description && (
        <p className="text-sm text-slate-300 leading-relaxed mb-2">{description}</p>
      )}
      {myContribLabel && (
        <p className="text-[10px] font-semibold text-violet-300 uppercase tracking-wider mb-1.5">
          {myContribLabel}
        </p>
      )}
      <BulletList items={bullets} />
      {disclaimer && (
        <div className="flex gap-1.5 mt-3 pt-3 border-t border-navy-500/40">
          <AlertCircle size={11} className="text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-xs text-slate-500 italic leading-relaxed">{disclaimer}</p>
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeader eyebrow="Experience" title="Work history" />

      {/* Professional experience timeline */}
      <div className="relative pl-6 border-l border-navy-500/50">
        <div
          className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-blue-400 bg-navy-900"
          aria-hidden="true"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="bg-navy-700 border border-navy-500/40 rounded-xl p-5 mb-4 card-hover"
        >
          {/* Role header */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
            <h3 className="text-base font-bold text-slate-50">
              Associate Software Engineer
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-blue-200 bg-blue-500/10 border border-blue-500/25 rounded px-2 py-1 shrink-0">
              <Calendar size={11} aria-hidden="true" />
              March 2026 – Present
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-4">
            <Building2 size={13} aria-hidden="true" />
            Speshway Solutions Private Limited &nbsp;·&nbsp; Remote
          </div>

          {/* PriceUnmask */}
          <ProjectBlock
            name="PriceUnmask — Product Price Tracking & Analysis"
            tech="Python · FastAPI · SQLite · HTML · CSS · JavaScript · Chart.js · REST APIs · Git"
            bullets={[
              'Developed four major frontend features for a product price tracking and analysis application',
              'Built a product dashboard and interactive price history charts using Chart.js',
              'Integrated FastAPI REST APIs with JavaScript to retrieve product details, historical prices, and trend data',
              'Collaborated with an 8-member team on feature development, testing, and code reviews via Git and GitHub',
            ]}
            borderColor="border-blue-500/40"
          />

          {/* Vaani AI 2.0 */}
          <ProjectBlock
            name="Vaani AI 2.0 — Multilingual Voice Assistant"
            tech="Python · FastAPI · React · LangGraph · Groq · Gemini · Ollama"
            status="In Progress"
            statusVariant="amber"
            description="A multilingual voice-based home-service booking assistant that understands requests in Telugu, English, Hindi, or mixed languages, finds service providers, and supports appointment booking."
            myContribLabel="My individual contributions"
            bullets={[
              'Developed unit tests for Text-to-Speech (TTS) functionality using Pytest',
              'Developed a Speech-to-Text (STT) smoke testing script for multilingual audio validation',
              'Tested English, Telugu, and mixed Telugu-English audio using Groq Whisper',
              'Updated technical documentation with STT testing instructions',
              'Validated code quality using Ruff, Mypy, and Pytest',
              'Submitted GitHub pull requests for voice module testing improvements',
            ]}
            disclaimer="Overall system architecture — LangGraph orchestration, multi-LLM routing, and booking pipeline — is the work of the broader engineering team. No proprietary code or internal links are shared here."
            borderColor="border-violet-500/40"
          />
        </motion.div>
      </div>

      {/* Academic project */}
      <div className="mt-10">
        <div className="flex items-center gap-2 mb-5">
          <GraduationCap size={15} className="text-violet-400" aria-hidden="true" />
          <h3 className="text-slate-300 text-xs font-semibold uppercase tracking-widest">
            Academic project
          </h3>
        </div>

        <div className="relative pl-6 border-l border-navy-500/50">
          <div
            className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-violet-400 bg-navy-900"
            aria-hidden="true"
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="bg-navy-700 border border-navy-500/40 rounded-xl p-5 card-hover"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
              <h3 className="text-base font-bold text-slate-50">
                Intrusion Detection System for Smart Vehicles
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-violet-200 bg-violet-500/10 border border-violet-500/25 rounded px-2 py-1 shrink-0">
                <Calendar size={11} aria-hidden="true" />
                2024 – 2025
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-4">
              <GraduationCap size={13} aria-hidden="true" />
              Arjun College of Technology · B.Tech Final Year Project
            </div>
            <ul className="space-y-1.5">
              {[
                'Developed an IDS using supervised ML algorithms to detect anomalies and cyberattacks in Controller Area Network (CAN) bus communications',
                'Performed data preprocessing, feature selection, model training, and evaluation on real-world datasets',
              ].map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-300 leading-relaxed">
                  <ChevronRight size={13} className="text-violet-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
