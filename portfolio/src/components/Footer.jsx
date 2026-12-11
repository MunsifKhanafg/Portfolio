import { FiArrowUp, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile, socials } from '../data/portfolioData.js'
import { scrollToId } from '../lib/scroll.js'

const github = socials.find((s) => s.icon === 'github')?.url
const linkedin = socials.find((s) => s.icon === 'linkedin')?.url

// Contact details live in the footer too, so a recruiter never has to hunt.
export default function Footer() {
  const year = new Date().getFullYear()
  const linkClass =
    'cursor-hover inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white'

  return (
    <footer className="relative border-t border-white/5 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-base font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-500">{profile.title} · Open to remote roles</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a href={`mailto:${profile.email}`} className={linkClass}>
            <FiMail /> {profile.email}
          </a>
          {github && (
            <a href={github} target="_blank" rel="noreferrer" className={linkClass}>
              <FiGithub /> GitHub
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer" className={linkClass}>
              <FiLinkedin /> LinkedIn
            </a>
          )}
        </div>

        <div className="flex items-center gap-4">
          <p className="font-mono text-xs text-slate-500">
            © {year} {profile.name}
          </p>
          <button
            onClick={() => scrollToId('home')}
            className="cursor-hover flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Back to top"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
