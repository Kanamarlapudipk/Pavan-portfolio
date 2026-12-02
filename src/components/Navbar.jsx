import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/95 backdrop-blur-md border-b border-navy-500/60'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNav('#hero') }}
          className="text-white font-bold text-base tracking-tight"
          aria-label="Pavan Kalyan — go to top"
        >
          PK<span className="text-blue-400">.</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6" role="list">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
                className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-150 font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/Pavan_Kalyan_Resume.pdf"
          download="Pavan_Kalyan_Resume.pdf"
          className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-blue-400 border border-blue-500/40 rounded-lg px-3 py-1.5 hover:bg-blue-500/10 transition-colors duration-150"
          aria-label="Download resume PDF"
        >
          Resume
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-400 hover:text-white p-1 rounded"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-navy-800/98 backdrop-blur-md border-b border-navy-500/60"
          >
            <ul className="px-5 py-4 flex flex-col gap-1" role="list">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
                    className="block py-2.5 text-slate-300 hover:text-blue-400 text-sm font-medium transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-navy-500/40 mt-1">
                <a
                  href="/Pavan_Kalyan_Resume.pdf"
                  download="Pavan_Kalyan_Resume.pdf"
                  className="block py-2.5 text-blue-400 text-sm font-semibold"
                  onClick={() => setOpen(false)}
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
