import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowUpRight, FiCheck, FiChevronDown } from 'react-icons/fi'
import { projects, socials } from '../data/portfolioData.js'
import { TECH_ICONS } from '../lib/techIcons.js'
import SectionHeading from './SectionHeading.jsx'

// Deterministic gradient per project (based on id) so placeholder cards
// look intentional rather than random, and stay stable across renders.
const GRADIENTS = [
  'from-accent/30 via-base-800 to-accent-violet/20',
  'from-accent-violet/30 via-base-800 to-accent-emerald/20',
  'from-accent-emerald/25 via-base-800 to-accent/20',
  'from-accent/25 via-base-800 to-accent-emerald/25',
]

function gradientFor(id) {
  const hash = [...id].reduce((acc, c) => acc + c.charCodeAt(0), 0)
  return GRADIENTS[hash % GRADIENTS.length]
}

const ROTATE_INTERVAL = 3200 // ms between screenshot crossfades

// Cover image for a project card. Cycles through project.images with a
// crossfade when there's more than one. Any image that fails to load
// (e.g. a placeholder path before the real file is added) is dropped from
// rotation; if none load, it falls back to the initials gradient card.
function ProjectCover({ project }) {
  const sources = project.images ?? []
  const [failed, setFailed] = useState(() => new Set())
  const [index, setIndex] = useState(0)

  const validSources = sources.filter((_, i) => !failed.has(i))

  useEffect(() => {
    if (validSources.length < 2) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % validSources.length)
    }, ROTATE_INTERVAL)
    return () => clearInterval(id)
  }, [validSources.length])

  const markFailed = (i) => setFailed((prev) => new Set(prev).add(i))

  if (validSources.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110">
        <span className="font-display text-5xl font-bold text-white/10 select-none">
          {project.name
            .split(' ')
            .map((w) => w[0])
            .join('')
            .slice(0, 3)}
        </span>
        {/* Hidden probes — pick up a screenshot the moment it's added without a refresh. */}
        {sources.map((src, i) => (
          <img key={src} src={src} alt="" className="hidden" onError={() => markFailed(i)} />
        ))}
      </div>
    )
  }

  const safeIndex = index % validSources.length

  return (
    <AnimatePresence mode="wait">
      <motion.img
        key={validSources[safeIndex]}
        src={validSources[safeIndex]}
        alt={`${project.name} screenshot`}
        loading="lazy"
        decoding="async"
        onError={() => markFailed(sources.indexOf(validSources[safeIndex]))}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
    </AnimatePresence>
  )
}

function CaseStudy({ study }) {
  const rows = [
    ['Problem', study.problem],
    ['My role', study.role],
    ['Result', study.result],
  ]
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="overflow-hidden"
    >
      <div className="mt-5 space-y-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-sm">
        {rows.map(([label, text]) => (
          <div key={label}>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent/80">{label}</p>
            <p className="mt-1 text-slate-300">{text}</p>
          </div>
        ))}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent/80">Key decisions</p>
          <ul className="mt-1 space-y-1">
            {study.decisions.map((d) => (
              <li key={d} className="flex items-start gap-2 text-slate-300">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

function ProjectCard({ project, index, large }) {
  const [showStudy, setShowStudy] = useState(false)
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`group glass glass-hover flex flex-col overflow-hidden rounded-3xl ${
        large ? 'lg:col-span-2' : ''
      }`}
    >
      <div
        className={`relative h-52 overflow-hidden bg-gradient-to-br ${gradientFor(project.id)} ${
          large ? 'sm:h-64' : ''
        }`}
      >
        <ProjectCover project={project} />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base-950/90 via-base-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <p className="pointer-events-none absolute bottom-4 left-5 right-5 translate-y-3 text-sm text-slate-200 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {project.longDescription}
        </p>
        {project.featured && (
          <span className="absolute top-4 left-4 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-white">{project.name}</h3>
          <div className="flex shrink-0 items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="cursor-hover flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FiGithub size={15} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} live demo`}
                className="cursor-hover flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FiExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-400">{project.description}</p>

        {project.highlights?.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                <FiCheck className="mt-0.5 shrink-0 text-accent-emerald" size={14} />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => {
            const brand = TECH_ICONS[tag]
            const TagIcon = brand?.icon
            return (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
              >
                {TagIcon && <TagIcon size={12} style={{ color: brand.color }} />}
                {tag}
              </span>
            )
          })}
        </div>

        {project.caseStudy && (
          <>
            <button
              type="button"
              onClick={() => setShowStudy((v) => !v)}
              aria-expanded={showStudy}
              className="cursor-hover mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-slate-200 hover:text-white"
            >
              {showStudy ? 'Hide case study' : 'Read case study'}
              <FiChevronDown className={`transition-transform ${showStudy ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {showStudy && <CaseStudy study={project.caseStudy} />}
            </AnimatePresence>
          </>
        )}

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="cursor-hover group/link mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
          >
            View live
            <FiArrowUpRight className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Things I've built"
          subtitle="Full-stack projects built end-to-end — from schema design to the last pixel of the UI."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} large={project.featured} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-400">Want to see more of my work?</p>
          <a
            href={socials.find((s) => s.icon === 'github')?.url}
            target="_blank"
            rel="noreferrer"
            className="cursor-hover glass glass-hover mt-4 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
          >
            <FiGithub />
            Explore more projects on GitHub
            <FiArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}
