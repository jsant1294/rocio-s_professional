'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useSiteCopy } from '../i18n/LocaleProvider'

type FaqItem = {
  question: string
  answer: string
}

function FAQItem({ faq, index }: { faq: FaqItem; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      className="luxe-card rounded-[1.2rem]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-start justify-between hover:bg-white/[0.03] transition-colors text-left"
      >
        <h4 className="font-semibold text-[#f4ece2] pr-4">
          {faq.question}
        </h4>
        <ChevronDown
          size={20}
          className={`flex-shrink-0 text-[#d4b07d] transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <motion.div
          className="px-6 py-4 bg-white/[0.02] border-t border-[#b38a57]/18"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <p className="text-white/66 leading-relaxed">
            {faq.answer}
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}

export function FAQ() {
  const copy = useSiteCopy().faq

  return (
    <section id="faq" className="luxe-section-alt py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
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
          <p className="text-white/68 text-lg">
            {copy.description}
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {copy.items.map((faq, idx) => (
            <FAQItem key={idx} faq={faq} index={idx} />
          ))}
        </div>

        {/* Additional Help */}
        <motion.div
          className="mt-16 p-8 luxe-card rounded-[1.4rem] text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-white/68 mb-4">
            {copy.contactPrompt}
          </p>
          <a
            href="mailto:professional@rociophotography.com"
            className="inline-block luxe-button"
          >
            {copy.contactCta}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
