'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useSiteCopy } from '../i18n/LocaleProvider'

export function Process() {
  const copy = useSiteCopy().process

  return (
    <section id="process" className="luxe-section-alt py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label justify-center mb-5">
            {copy.eyebrow}
          </p>
          <h2 className="mb-4">
            {copy.title}
          </h2>
          <p className="text-white/68 text-lg max-w-2xl mx-auto">
            {copy.description}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {copy.steps.map((step, idx) => (
            <motion.div
              key={idx}
              className="flex gap-8 mb-8 last:mb-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              {/* Step Number */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full border border-[#b38a57]/40 bg-[#2a1a15] text-[#f4ece2] flex items-center justify-center text-lg font-display flex-shrink-0">
                  {idx + 1}
                </div>
                {idx < copy.steps.length - 1 && (
                  <div className="w-px h-20 bg-[#b38a57]/30 mt-4" />
                )}
              </div>

              {/* Content */}
              <div className="pb-8 flex-1 luxe-card rounded-[1.4rem] p-6">
                <h3 className="font-display text-2xl mb-2">
                  {step.title}
                </h3>
                <p className="text-white/68 mb-4">
                  {step.description}
                </p>

                {/* Details */}
                <div className="space-y-2">
                  {step.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={18} className="text-[#d4b07d] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/62">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
