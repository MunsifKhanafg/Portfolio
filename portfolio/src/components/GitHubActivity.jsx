import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiStar, FiUsers, FiBook, FiArrowUpRight } from 'react-icons/fi'
import { socials } from '../data/portfolioData.js'
import SectionHeading from './SectionHeading.jsx'

const githubUrl = socials.find((s) => s.icon === 'github')?.url ?? ''
const username = githubUrl.split('/').filter(Boolean).pop()

// Live GitHub activity pulled from the public GitHub API (no key needed).
// If the request fails or is rate-limited, the whole section quietly hides
// itself instead of showing an error to a recruiter.
export default function GitHubActivity() {
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [chartFailed, setChartFailed] = useState(false)

  useEffect(() => {
    if (!username) return
    const controller = new AbortController()
    const opts = { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } }

    Promise.all([
      fetch(`https://api.github.com/users/${username}`, opts).then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, opts).then((r) =>
        r.ok ? r.json() : Promise.reject(),
      ),
    ])
      .then(([u, r]) => {
        setUser(u)
        setRepos(
          r
            .filter((repo) => !repo.fork)
            .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
            .slice(0, 4),
        )
      })
      .catch(() => {})

    return () => controller.abort()
  }, [])

  if (!user) return null

  const stats = [
    { icon: FiBook, label: 'Public repos', value: user.public_repos },
    { icon: FiUsers, label: 'Followers', value: user.followers },
  ]

  return (
    <section id="github" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Open source"
          title="Code you can inspect"
          subtitle="Live from my GitHub profile. Every repository is public so you can read how I write code."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={user.avatar_url}
                alt={`${user.login} on GitHub`}
                width="56"
                height="56"
                loading="lazy"
                className="h-14 w-14 rounded-full border border-white/10"
              />
              <div>
                <p className="font-display text-lg font-semibold text-white">@{user.login}</p>
                <p className="text-sm text-slate-400">GitHub profile</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-white/5 px-4 py-2.5 text-center">
                  <p className="flex items-center justify-center gap-1.5 font-display text-lg font-semibold text-white">
                    <Icon size={14} className="text-accent" />
                    {value}
                  </p>
                  <p className="text-[11px] text-slate-500">{label}</p>
                </div>
              ))}
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="cursor-hover group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-base-950 transition-transform hover:-translate-y-0.5"
              >
                <FiGithub />
                Follow
                <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {!chartFailed && (
            <div className="mt-7 overflow-x-auto rounded-2xl bg-white/[0.03] p-4">
              <img
                src={`https://ghchart.rshah.org/7dd3fc/${user.login}`}
                alt={`${user.login} GitHub contribution graph`}
                loading="lazy"
                onError={() => setChartFailed(true)}
                className="mx-auto min-w-[640px]"
              />
            </div>
          )}

          {repos.length > 0 && (
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-hover glass-hover rounded-2xl border border-white/5 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate font-mono text-sm font-medium text-accent">{repo.name}</p>
                    <span className="flex shrink-0 items-center gap-1 text-xs text-slate-500">
                      <FiStar size={12} />
                      {repo.stargazers_count}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-400">
                    {repo.description || 'No description yet.'}
                  </p>
                  {repo.language && <p className="mt-3 font-mono text-[11px] text-slate-500">{repo.language}</p>}
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
