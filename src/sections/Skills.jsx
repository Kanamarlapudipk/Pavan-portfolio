import { Code2, Layout, Server, Database, Sparkles, TestTube2, Wrench } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import { staggerContainer, fadeUp, viewportOptions } from '../hooks/useScrollAnimation'

const skillGroups = [
  {
    icon: Code2,
    label: 'Languages',
    color: 'text-blue-400',
    skills: [
      { name: 'JavaScript', variant: 'blue' },
      { name: 'Python', variant: 'blue' },
    ],
  },
  {
    icon: Layout,
    label: 'Frontend',
    color: 'text-violet-400',
    skills: [
      { name: 'HTML5', variant: 'default' },
      { name: 'CSS3', variant: 'default' },
      { name: 'React.js', variant: 'violet' },
      { name: 'React Router', variant: 'violet' },
      { name: 'Bootstrap', variant: 'default' },
      { name: 'Chart.js', variant: 'default' },
      { name: 'Responsive Design', variant: 'default' },
    ],
  },
  {
    icon: Server,
    label: 'Backend',
    color: 'text-blue-400',
    skills: [
      { name: 'Node.js', variant: 'blue' },
      { name: 'Express.js', variant: 'blue' },
      { name: 'FastAPI', variant: 'blue' },
      { name: 'REST APIs', variant: 'default' },
      { name: 'JWT Auth', variant: 'default' },
      { name: 'OTP Auth', variant: 'default' },
      { name: 'SQLAlchemy', variant: 'default' },
    ],
  },
  {
    icon: Database,
    label: 'Database',
    color: 'text-violet-400',
    skills: [
      { name: 'MongoDB', variant: 'violet' },
      { name: 'MySQL', variant: 'violet' },
      { name: 'SQLite', variant: 'default' },
      { name: 'PostgreSQL', variant: 'default', note: 'Basic' },
      { name: 'Redis', variant: 'default', note: 'Basic' },
    ],
  },
  {
    icon: Sparkles,
    label: 'Generative AI',
    color: 'text-amber-400',
    skills: [
      { name: 'Groq API', variant: 'amber' },
      { name: 'Gemini API', variant: 'amber' },
      { name: 'Ollama', variant: 'amber' },
      { name: 'STT', variant: 'amber' },
      { name: 'TTS', variant: 'amber' },
      { name: 'LangGraph', variant: 'learning', note: 'Learning' },
    ],
  },
  {
    icon: TestTube2,
    label: 'Testing',
    color: 'text-teal-400',
    skills: [
      { name: 'Pytest', variant: 'teal' },
      { name: 'Unit Testing', variant: 'teal' },
      { name: 'Smoke Testing', variant: 'default' },
      { name: 'API Testing', variant: 'default' },
    ],
  },
  {
    icon: Wrench,
    label: 'Tools',
    color: 'text-slate-300',
    skills: [
      { name: 'Git', variant: 'default' },
      { name: 'GitHub', variant: 'default' },
      { name: 'VS Code', variant: 'default' },
      { name: 'Postman', variant: 'default' },
      { name: 'Docker', variant: 'default' },
      { name: 'Docker Compose', variant: 'default' },
      { name: 'Ruff', variant: 'default' },
      { name: 'Mypy', variant: 'default' },
    ],
  },
]

const variantClass = {
  blue: 'bg-blue-500/10 border-blue-500/25 text-blue-200',
  violet: 'bg-violet-500/10 border-violet-500/25 text-violet-200',
  amber: 'bg-amber-500/10 border-amber-500/25 text-amber-200',
  teal: 'bg-teal-500/10 border-teal-500/25 text-teal-200',
  learning: 'bg-teal-500/8 border-teal-500/20 text-teal-300',
  default: 'bg-navy-800 border-navy-500/50 text-slate-300',
}

function SkillTag({ name, variant, note }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded-md px-2.5 py-1 text-xs font-medium ${variantClass[variant] || variantClass.default}`}
    >
      {name}
      {note && (
        <span className={`text-[9px] rounded px-1 py-0.5 font-semibold tracking-wide ${
          note === 'Learning'
            ? 'bg-teal-500/20 text-teal-300'
            : 'bg-slate-500/20 text-slate-400'
        }`}>
          {note}
        </span>
      )}
    </span>
  )
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeader
        eyebrow="Technical skills"
        title="What I work with"
        subtitle="Skills from professional experience, project work, and ongoing learning"
      />

      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {skillGroups.map(({ icon: Icon, label, color, skills }) => (
          <motion.div
            key={label}
            variants={fadeUp}
            className="bg-navy-700 border border-navy-500/40 rounded-xl p-5 card-hover"
          >
            <div className="flex items-center gap-2 mb-4">
              <Icon size={15} className={color} aria-hidden="true" />
              <h3 className="text-slate-200 text-xs font-semibold uppercase tracking-widest">
                {label}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <SkillTag key={s.name} {...s} />
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
