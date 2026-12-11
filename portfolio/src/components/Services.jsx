import { motion } from 'framer-motion'
import { FiLayers, FiZap, FiGrid, FiCreditCard, FiArrowUpRight } from 'react-icons/fi'
import { services } from '../data/portfolioData.js'
import { scrollToId } from '../lib/scroll.js'
import SectionHeading from './SectionHeading.jsx'

const ICONS = { layers: FiLayers, zap: FiZap, grid: FiGrid, card: FiCreditCard }
const ACCENTS = ['text-accent', 'text-accent-violet', 'text-accent-emerald', 'text-accent']

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What I do"
          title="How I can help your team"
          subtitle="The kinds of products I can take from idea to deployed, working software."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? FiLayers
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass glass-hover flex flex-col rounded-3xl p-6"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ${ACCENTS[i % ACCENTS.length]}`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{s.description}</p>
                <p className="mt-4 border-t border-white/5 pt-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  See: <span className="text-slate-300 normal-case tracking-normal">{s.example}</span>
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center"
        >
          <button
            onClick={() => scrollToId('contact')}
            className="cursor-hover group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-base-950 shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Hire me for your project
            <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
