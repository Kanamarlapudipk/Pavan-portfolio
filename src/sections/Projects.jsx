import { ExternalLink, ShoppingCart, Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import { staggerContainer, fadeUp, viewportOptions } from '../hooks/useScrollAnimation'

const projects = [
  {
    icon: ShoppingCart,
    iconBg: 'bg-teal-500/10',
    iconColor: 'text-teal-400',
    name: 'Nxt Trendz',
    tagline: 'E-Commerce Web App',
    description:
      'An Amazon and Flipkart inspired e-commerce application with product browsing, JWT-based authentication, protected routes, and persistent sessions via local storage.',
    myWork:
      'Built end-to-end independently — UI, authentication flow, and REST API integration.',
    tech: ['React.js', 'JavaScript', 'Bootstrap', 'React Router', 'REST APIs', 'JWT', 'Local Storage'],
    demoUrl: 'https://pavan200.ccbp.tech',
    demoLabel: 'View demo',
  },
  {
    icon: Briefcase,
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-400',
    name: 'Jobby App',
    tagline: 'Job Search Web App',
    description:
      'A job search application with login, home, job listing, and job detail pages. Implements JWT authentication, protected routes, and reusable React components.',
    myWork:
      'Developed all pages independently — Login, Home, Jobs, and Job Details — with React Router and form handling.',
    tech: ['React.js', 'JavaScript', 'Bootstrap', 'React Router', 'REST APIs', 'JWT', 'Local Storage'],
    demoUrl: 'https://pavan9797.ccbp.tech',
    demoLabel: 'View demo',
  },
]

function ProjectCard({ icon: Icon, iconBg, iconColor, name, tagline, description, myWork, tech, demoUrl, demoLabel }) {
  return (
    <motion.article
      variants={fadeUp}
      className="bg-navy-700 border border-navy-500/40 rounded-xl p-6 flex flex-col card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center`}>
          <Icon size={20} className={iconColor} aria-hidden="true" />
        </div>
        {demoUrl && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${demoLabel} for ${name}`}
            className="inline-flex items-center gap-1.5 text-xs text-blue-300 hover:text-blue-200 border border-blue-500/30 hover:border-blue-400/50 rounded-lg px-3 py-1.5 transition-colors"
          >
            {demoLabel} <ExternalLink size={11} />
          </a>
        )}
      </div>

      <h3 className="text-base font-bold text-slate-100 mb-0.5">{name}</h3>
      <p className="text-xs text-slate-400 mb-3 font-medium">{tagline}</p>
      <p className="text-sm text-slate-300 leading-relaxed mb-3">{description}</p>

      {myWork && (
        <div className="bg-navy-800/60 border-l-2 border-blue-500/35 rounded-r-md px-3 py-2 mb-4">
          <p className="text-[10px] font-semibold text-blue-300 uppercase tracking-wider mb-0.5">
            My contribution
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">{myWork}</p>
        </div>
      )}

      {/* Screenshot slot — replace the div below with an <img> when you have screenshots */}
      {/* <img src="/screenshots/nxt-trendz.png" alt="Nxt Trendz screenshot" className="rounded-lg mb-4 w-full object-cover" /> */}

      <div className="mt-auto flex flex-wrap gap-1.5">
        {tech.map((t) => (
          <span
            key={t}
            className="text-xs bg-navy-800 border border-navy-500/40 text-slate-400 rounded px-2 py-0.5"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionHeader
        eyebrow="Personal projects"
        title="What I've built"
        subtitle="React.js projects demonstrating frontend development and REST API integration"
      />

      <motion.div
        className="grid sm:grid-cols-2 gap-5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {projects.map((p) => (
          <ProjectCard key={p.name} {...p} />
        ))}
      </motion.div>

      <p className="text-xs text-slate-500 text-center mt-5">
        Work projects (PriceUnmask, Vaani AI 2.0) are detailed in the Experience section above.
      </p>
    </SectionWrapper>
  )
}
