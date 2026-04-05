'use client'

import { motion } from 'framer-motion'
import { conciergeAgents } from './concierge-data'

function openConcierge(agentId?: string) {
  if (typeof window === 'undefined') {
    return
  }

  window.dispatchEvent(
    new CustomEvent('rocio-concierge:open', {
      detail: { agentId },
    }),
  )
}

export function ConciergeExperience() {
  return (
    <section className="luxe-section py-24 px-4 sm:px-6 lg:px-8 border-y border-[#b38a57]/12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] items-start"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="section-label mb-5">Private Concierge</p>
            <h2 className="mb-5 max-w-[12ch]">
              A Five-Mind Luxury Assistant For High-Intent Clients
            </h2>
            <p className="text-white/68 max-w-xl mb-8">
              One elegant concierge interface. Five specialist roles behind it. The experience feels bespoke, calm, and highly guided instead of sounding like a generic chatbot.
            </p>

            <div className="space-y-4 mb-8">
              <div className="luxe-card rounded-[1.5rem] p-5">
                <p className="text-[#d4b07d] uppercase tracking-[0.2em] text-[0.72rem] mb-2">
                  What it does
                </p>
                <p className="text-white/68">
                  Matches the right session, refines wardrobe direction, plans the experience, recommends heirloom artwork, and moves ready clients into consultation.
                </p>
              </div>
              <div className="luxe-card rounded-[1.5rem] p-5">
                <p className="text-[#d4b07d] uppercase tracking-[0.2em] text-[0.72rem] mb-2">
                  Why it feels premium
                </p>
                <p className="text-white/68">
                  The assistant speaks with white-glove clarity, routes by intent, and presents the studio like a private service rather than a commodity booking funnel.
                </p>
              </div>
            </div>

            <button className="luxe-button" onClick={() => openConcierge()}>
              Open Private Concierge
            </button>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {conciergeAgents.map((agent, index) => (
              <motion.button
                key={agent.id}
                className="luxe-card rounded-[1.5rem] p-6 text-left group"
                onClick={() => openConcierge(agent.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                whileHover={{ y: -6 }}
              >
                <div className={`h-1.5 w-20 rounded-full bg-gradient-to-r ${agent.accent} mb-5`} />
                <p className="text-[#d4b07d] uppercase tracking-[0.2em] text-[0.7rem] mb-2">
                  {agent.name}
                </p>
                <h3 className="text-[1.35rem] mb-3 group-hover:text-[#f1debf] transition-colors">
                  {agent.title}
                </h3>
                <p className="text-white/62 text-sm mb-5">
                  {agent.description}
                </p>
                <p className="text-white/48 text-[0.72rem] uppercase tracking-[0.2em]">
                  Launch Specialist View
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
