import { motion } from 'framer-motion'
import { fadeUp, viewportOptions } from '../hooks/useScrollAnimation'

export default function SectionWrapper({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`py-14 px-5 border-b border-navy-500/50 ${className}`}
    >
      <motion.div
        className="max-w-5xl mx-auto"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {children}
      </motion.div>
    </section>
  )
}
