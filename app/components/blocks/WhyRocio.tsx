'use client'

import { motion } from 'framer-motion'
import { Award, Target, Heart, Zap } from 'lucide-react'
import { useSiteCopy } from '../i18n/LocaleProvider'

const reasonIcons = [Award, Target, Heart, Zap]

export function WhyRocio() {
  const copy = useSiteCopy().whyRocio

  return (
    <section className="luxe-section-alt py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label mb-5">
              {copy.eyebrow}
            </p>
            <h2 className="mb-6">
              {copy.title}
            </h2>
            <p className="text-white/68 mb-8 leading-relaxed">
              {copy.description}
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {copy.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl text-[#d4b07d] mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-white/58">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Reasons */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {copy.reasons.map((reason, idx) => {
              const Icon = reasonIcons[idx]
              return (
                <motion.div
                  key={idx}
                  className="luxe-card rounded-[1.4rem] p-6 transition-all"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full border border-[#b38a57]/40 bg-[#2a1a15] flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-[#d4b07d]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#f4ece2] mb-1">
                        {reason.title}
                      </h4>
                      <p className="text-sm text-white/62">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
