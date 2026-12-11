import { techStrip } from '../data/portfolioData.js'
import { TECH_ICONS } from '../lib/techIcons.js'

// Infinite, pausable marquee of technology logos. The list is rendered twice
// and the track is translated by -50%, so the loop is seamless.
export default function TechStrip() {
  const items = techStrip.filter((name) => TECH_ICONS[name])
  const loop = [...items, ...items]

  return (
    <section aria-label="Technologies I work with" className="relative px-5 pb-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.25em] text-slate-500">
          Tools I build with
        </p>

        <div className="marquee-mask glass overflow-hidden rounded-2xl py-5">
          <ul className="marquee-track flex w-max items-center gap-10 pr-10">
            {loop.map((name, i) => {
              const { icon: Icon, color } = TECH_ICONS[name]
              return (
                <li
                  key={`${name}-${i}`}
                  aria-hidden={i >= items.length}
                  className="flex shrink-0 items-center gap-3 text-slate-300"
                >
                  <Icon size={26} style={{ color }} />
                  <span className="text-sm font-medium">{name}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
